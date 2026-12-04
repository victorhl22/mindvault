import os
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")

DATABASE_URL = os.getenv("DATABASE_URL") or "postgresql+psycopg://mindvault:mindvault@localhost:5432/mindvault"
TEST_DATABASE_URL = os.getenv("TEST_DATABASE_URL") or "postgresql+psycopg://mindvault:mindvault@localhost:5432/mindvault_test"