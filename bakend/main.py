from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from pydantic import BaseModel

import numpy as np
import joblib
import os



app = FastAPI(

    title="Heart Disease AI API",

    description="Machine Learning Heart Disease Prediction",

    version="1.0"

)



# CORS for Next.js

app.add_middleware(

    CORSMiddleware,

    allow_origins=[
        "http://localhost:3000"
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],

)



# Load model

MODEL_PATH = "models/model.pkl"



if not os.path.exists(MODEL_PATH):

    raise FileNotFoundError(
        "model.pkl not found. Run train_model.py first."
    )



model = joblib.load(
    MODEL_PATH
)




# Patient schema

class Patient(BaseModel):

    age: int

    sex: int

    cp: int

    trestbps: int

    chol: int

    fbs: int

    restecg: int

    thalach: int

    exang: int

    oldpeak: float





# Home route

@app.get("/")

def home():

    return {

        "message":
        "❤️ Heart Disease AI Backend Running"

    }




# Prediction route

@app.post("/predict")

def predict(patient: Patient):


    input_data = np.array([[

        patient.age,

        patient.sex,

        patient.cp,

        patient.trestbps,

        patient.chol,

        patient.fbs,

        patient.restecg,

        patient.thalach,

        patient.exang,

        patient.oldpeak

    ]])


    prediction = model.predict(
        input_data
    )[0]



    probability = None


    if hasattr(model, "predict_proba"):

        probability = model.predict_proba(
            input_data
        )[0][1]


        probability = round(
            probability * 100,
            2
        )



    if prediction == 1:

        result = "High Risk"

    else:

        result = "Low Risk"




    return {


        "prediction":
        int(prediction),


        "result":
        result,


        "risk_percentage":
        probability

    }