import sys
import os
import cv2
import numpy as np

sys.path.append(os.path.dirname(__file__))

from services.model_handler import cnn_service

# create a dummy blank image
img = np.zeros((480, 640, 3), dtype=np.uint8)
print("Dummy image prediction:", cnn_service.predict_frame(img))
