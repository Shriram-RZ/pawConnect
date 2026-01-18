from sqlalchemy import create_engine, text

# Hardcoded from .env for standalone execution
DATABASE_URL = "mysql+pymysql://root:12345678@localhost:3306/pawconnect"

def fix_clinics_schema():
    engine = create_engine(DATABASE_URL)
    with engine.connect() as connection:
        # Check if column exists first
        check_sql = text("""
            SELECT count(*) 
            FROM information_schema.COLUMNS 
            WHERE TABLE_SCHEMA = 'pawconnect' 
            AND TABLE_NAME = 'clinics' 
            AND COLUMN_NAME = 'profile_image_url'
        """)
        result = connection.execute(check_sql).scalar()
        
        if result == 0:
            print("Adding profile_image_url to clinics table...")
            sql = text("""
                ALTER TABLE clinics 
                ADD COLUMN profile_image_url VARCHAR(500) NULL AFTER description;
            """)
            connection.execute(sql)
            connection.commit()
            print("Successfully added profile_image_url to clinics.")
        else:
            print("Column profile_image_url already exists in clinics.")

if __name__ == "__main__":
    fix_clinics_schema()
