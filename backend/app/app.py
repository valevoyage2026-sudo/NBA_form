from database.db import Session,get_db_Session
from fastapi import FastAPI, Depends,HTTPException
from sqlalchemy.ext.asyncio import  AsyncSession
from contextlib import asynccontextmanager
from sqlalchemy import select,MetaData,Table,Column,Integer,String,Text,Boolean,Numeric,DateTime
import json
import re

#from core.api.db import Session,get_db_Session


app=FastAPI()

def reflect_schema(sync_connection) -> dict:
    """Reflects database tables synchronously inside run_sync."""
    metadata = MetaData()
    metadata.reflect(bind=sync_connection)
    
    schema_dump = {}
    for table_name, table in metadata.tables.items():
        schema_dump[table_name] = {
            "columns": [
                {
                    "name": col.name,
                    "type": str(col.type),
                    "nullable": col.nullable,
                }
                for col in table.columns
            ],
            "primary_keys": [pk.name for pk in table.primary_key.columns],
        }
    return schema_dump

@app.get("/database")
async def get_data(session:AsyncSession=Depends(get_db_Session))->dict:

    try:
        connection= await session.connection()
        
        
        return{
             "status":"sucsess",             
             "schema":await connection.run_sync(reflect_schema)

        }
       


    except Exception as e:
        raise HTTPException(
            status_code=404,
            detail=f"Failed to reflect database metadata using session: {str(e)}"
        )
    
@app.get("/download_metadata")
async def download_metedata(session:AsyncSession=Depends(get_db_Session))->dict:
       try:
            connection=await session.connection()
            schema_data=await connection.run_sync(reflect_schema)

            with open("schema_data","w",encoding="utf-8") as f:
                 json.dump(schema_data,f,indent=4)
            return{
                 "schema_data":schema_data
            }     
       except Exception as e:
           raise HTTPException(
            status_code=500,
            detail=f"Failed to save database metadata: {str(e)}"
        )





def parse_javascript_state(file_path: str) -> dict:
    import os
    if not os.path.exists(file_path):
        return {"error": f"File not found at: {file_path}"}
        
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()
        
    # Find useState definitions: const [stateVar, setStateVar] = useState( ... );
    pattern = re.compile(r'const\s+\[\s*([a-zA-Z0-9_]+)\s*,\s*set[a-zA-Z0-9_]+\s*\]\s*=\s*useState\(')
    results = {}
    
    for match in pattern.finditer(content):
        state_var = match.group(1)
        start_idx = match.end()
        
        # Balance parentheses/braces to extract the initial state argument value
        brace_count = 1
        current_idx = start_idx
        js_val_chars = []
        
        while brace_count > 0 and current_idx < len(content):
            char = content[current_idx]
            if char == '(':
                brace_count += 1
            elif char == ')':
                brace_count -= 1
            if brace_count > 0:
                js_val_chars.append(char)
            current_idx += 1
            
        js_val_str = "".join(js_val_chars).strip()
        
        # Clean comments
        js_val_str = re.sub(r'//.*', '', js_val_str)
        js_val_str = re.sub(r'/\*[\s\S]*?\*/', '', js_val_str)
        
        # Translate simple JS literals to JSON structures
        # Replace single quotes with double quotes
        json_like = js_val_str.replace("'", '"')
        # Quote unquoted object keys (e.g. n: "" -> "n": "")
        json_like = re.sub(r'([a-zA-Z0-9_]+)\s*:', r'"\1":', json_like)
        # Strip trailing commas
        json_like = re.sub(r',\s*([}\]])', r'\1', json_like)
        
        try:
            parsed_val = json.loads(json_like)
        except Exception:
            # Fallback extraction for arrays or structures that didn't clean perfectly
            if js_val_str.startswith('[') and js_val_str.endswith(']'):
                keys = re.findall(r'([a-zA-Z0-9_]+)\s*:', js_val_str)
                parsed_val = [{k: "" for k in keys}] if keys else []
            elif js_val_str.startswith('{') and js_val_str.endswith('}'):
                keys = re.findall(r'([a-zA-Z0-9_]+)\s*:', js_val_str)
                parsed_val = {k: "" for k in keys}
            else:
                parsed_val = js_val_str

        # Analyze structure into columns/types
        if isinstance(parsed_val, dict) and parsed_val:
            first_key = list(parsed_val.keys())[0]
            first_val = parsed_val[first_key]
            
            if isinstance(first_val, dict):
                # E.g., admissions -> CAY: { n: "", n1: "" }
                columns = [{"name": k, "type": "number" if k != "year" else "string"} for k in first_val.keys()]
                results[state_var] = {
                    "type": "table_grouped",
                    "rows": list(parsed_val.keys()),
                    "columns": columns
                }
            else:
                columns = [{"name": k, "type": "string" if v == "" else type(v).__name__} for k, v in parsed_val.items()]
                results[state_var] = {
                    "type": "object",
                    "columns": columns
                }
        elif isinstance(parsed_val, list):
            if parsed_val and isinstance(parsed_val[0], dict):
                columns = [{"name": k, "type": "string" if v == "" else type(v).__name__} for k, v in parsed_val[0].items()]
                results[state_var] = {
                    "type": "array_of_objects",
                    "columns": columns
                }
            else:
                results[state_var] = {
                    "type": "array",
                    "columns": []
                }
        else:
            # Simple state (e.g. activePanel, newSociety)
            if state_var not in ["loading", "saveStatus", "activePanel"]:
                results[state_var] = {
                    "type": type(parsed_val).__name__ if parsed_val is not None else "string"
                }
                
    return results

@app.get("/fetch_frontend_schema")
async def fetch_frontend_schema() -> dict:
    import os
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    frontend_path = os.path.join(base_dir, "..", "frontend", "src", "app", "page.js")
    
    schema_data = parse_javascript_state(frontend_path)
    if "error" in schema_data:
        raise HTTPException(status_code=404, detail=schema_data["error"])
    
    # Save the parsed schema directly in the backend folder
    schema_file_path = os.path.join(base_dir, "frontend_schema.json")
    try:
        with open(schema_file_path, "w", encoding="utf-8") as f:
            json.dump(schema_data, f, indent=4)
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to write frontend_schema.json: {str(e)}"
        )
        
    return {
        "status": "success",
        "schema_data": schema_data
    }

