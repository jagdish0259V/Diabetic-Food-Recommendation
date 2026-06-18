from pydantic import BaseModel

class FoodRequest(BaseModel):
    food_name: str

class PredictionResponse(BaseModel):
    food: str
    prediction: str

class UserSignup(BaseModel):
    name: str
    email: str
    password: str

class UserLogin(BaseModel):
    email: str
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str
