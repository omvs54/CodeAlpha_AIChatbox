import mysql.connector

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="98507802780m",
    database="chatbot_db"
)
cursor = db.cursor()
cursor.execute("SHOW TABLES")
for table in cursor:
    print(table)
cursor.close()
db.close()