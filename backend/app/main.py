from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from datetime import timedelta

from app.schemas import FoodRequest, PredictionResponse, UserSignup, UserLogin, TokenResponse
from app.predictor import predict_food
from app.auth import (
    create_access_token, 
    verify_token, 
    hash_password, 
    verify_password,
    users_db,
    ACCESS_TOKEN_EXPIRE_MINUTES
)

app = FastAPI()

# Allow frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Nutrition AI API Running 🚀"}

@app.post("/signup", response_model=TokenResponse)
def signup(user: UserSignup):
    # Check if user already exists
    if user.email in users_db:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Store user with hashed password
    hashed_password = hash_password(user.password)
    users_db[user.email] = {
        "name": user.name,
        "email": user.email,
        "password": hashed_password
    }
    
    # Create access token
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.email}, 
        expires_delta=access_token_expires
    )
    
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/login", response_model=TokenResponse)
def login(credentials: UserLogin):
    # Check if user exists
    if credentials.email not in users_db:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    user = users_db[credentials.email]
    
    # Verify password
    if not verify_password(credentials.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    # Create access token
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": credentials.email}, 
        expires_delta=access_token_expires
    )
    
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/predict", response_model=PredictionResponse)
def get_prediction(request: FoodRequest, current_user: str = Depends(verify_token)):
    result = predict_food(request.food_name)

    if result is None:
        return {
            "food": request.food_name,
            "prediction": "Food not found ❌"
        }

    return {
        "food": request.food_name,
        "prediction": result
    }
