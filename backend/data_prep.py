import pandas as pd

charge_table_headers = ['statute', 'charge']

df = pd.read_csv('charges.csv', header=None)
df = df[0].str.split(':', expand=True)
df.head()
df.columns = charge_table_headers
df = df.apply(lambda x: x.str.strip() if x.dtype == "object" else x)

df.to_csv("charge_table.csv", index=False)