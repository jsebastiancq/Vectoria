import pandas as pd
import os

upload_dir = r"c:\Users\melib\Documents\trae_projects\Electo\vectoria\data_uploads"

files = [f for f in os.listdir(upload_dir) if f.endswith('.xlsx')]

for file in files:
    print(f"--- Analyzing {file} ---")
    try:
        df = pd.read_excel(os.path.join(upload_dir, file))
        print("Columns:", df.columns.tolist())
        print("First 2 rows:")
        print(df.head(2).to_string())
        print("\n")
    except Exception as e:
        print(f"Error reading {file}: {e}")
