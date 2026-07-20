import re
import json
import os

def parse_javascript_state(file_path):
    if not os.path.exists(file_path):
        return {"error": f"File not found: {file_path}"}
        
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()
        
    # Regex to find: const [stateVar, setStateVar] = useState( ... );
    # We match matching parentheses using a basic parser or regex.
    # To handle nested brackets in useState, we can find the start and then match braces.
    pattern = re.compile(r'const\s+\[\s*([a-zA-Z0-9_]+)\s*,\s*set[a-zA-Z0-9_]+\s*\]\s*=\s*useState\(')
    
    results = {}
    
    for match in pattern.finditer(content):
        state_var = match.group(1)
        start_idx = match.end()
        
        # Match braces/parentheses to find the end of useState parameter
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
        
        # Parse the JS value string into Python structure
        parsed_structure = parse_js_literal(js_val_str)
        if parsed_structure is not None:
            results[state_var] = analyze_structure(parsed_structure)
            
    return results

def parse_js_literal(js_str):
    # Try to convert a JS object literal/array literal/value string into a Python dict/list/value
    js_str = js_str.strip()
    if not js_str:
        return None
        
    # If it is empty array
    if js_str == "[]":
        return []
    # If it is empty string
    if js_str in ['""', "''"]:
        return ""
    # If it is boolean
    if js_str == "true":
        return True
    if js_str == "false":
        return False
    if js_str == "null":
        return None
        
    # Convert JS object keys to double quotes to make it JSON-like
    # We handle unquoted keys (e.g. n: "") and single quotes
    # Replace single quotes with double quotes
    json_like = js_str.replace("'", '"')
    
    # Add quotes to unquoted keys, e.g. CAY: -> "CAY":
    # Match letters, numbers, underscores followed by colon
    json_like = re.sub(r'([a-zA-Z0-9_]+)\s*:', r'"\1":', json_like)
    
    # Strip trailing commas before closing braces/brackets (invalid in standard JSON)
    json_like = re.sub(r',\s*([}\]])', r'\1', json_like)
    
    try:
        return json.loads(json_like)
    except Exception:
        # Fallback to manual rough extraction if JSON parsing fails due to complex expressions
        return parse_js_fallback(js_str)

def parse_js_fallback(js_str):
    # A simple fallback parser using regex for fields
    # If we see array with objects
    if js_str.startswith('[') and js_str.endswith(']'):
        # Try to find all keys inside braces
        keys = re.findall(r'([a-zA-Z0-9_]+)\s*:', js_str)
        if keys:
            return [{k: "unknown" for k in keys}]
        return []
    if js_str.startswith('{') and js_str.endswith('}'):
        # Try to extract key-value structures
        keys = re.findall(r'([a-zA-Z0-9_]+)\s*:', js_str)
        return {k: "unknown" for k in keys}
    return js_str

def analyze_structure(val):
    if isinstance(val, dict):
        if not val:
            return {"type": "object", "columns": []}
        # Check if it has nested structure (e.g., CAY: { ... })
        first_key = list(val.keys())[0]
        first_val = val[first_key]
        
        if isinstance(first_val, dict):
            # Nested rows/groups like CAY, CAYm1
            # Let's get sub-columns
            sub_columns = []
            for col_name, col_val in first_val.items():
                col_type = get_type_name(col_val)
                sub_columns.append({"name": col_name, "type": col_type})
            return {
                "type": "table_grouped",
                "rows": list(val.keys()),
                "columns": sub_columns
            }
        else:
            columns = []
            for col_name, col_val in val.items():
                col_type = get_type_name(col_val)
                columns.append({"name": col_name, "type": col_type})
            return {
                "type": "object",
                "columns": columns
            }
            
    elif isinstance(val, list):
        if not val:
            return {"type": "array", "columns": []}
        first_item = val[0]
        if isinstance(first_item, dict):
            columns = []
            for col_name, col_val in first_item.items():
                col_type = get_type_name(col_val)
                columns.append({"name": col_name, "type": col_type})
            return {
                "type": "array_of_objects",
                "columns": columns
            }
        return {"type": "array_of_" + get_type_name(first_item)}
        
    else:
        return {"type": get_type_name(val)}

def get_type_name(val):
    if isinstance(val, bool):
        return "boolean"
    if isinstance(val, (int, float)):
        return "number"
    if isinstance(val, str):
        # Try to infer if it represents a number
        if val == "":
            return "string/number"
        try:
            float(val)
            return "number"
        except ValueError:
            return "string"
    return "unknown"
    #what is your name 

if __name__ == "__main__":
    filepath = r"d:\NBA_form\frontend\src\app\page.js"
    res = parse_javascript_state(filepath)
    print(json.dumps(res, indent=4))
