import asyncio
import websockets
import base64
import numpy as np
import cv2

async def test_ws():
    uri = "ws://localhost:8000/ws/live"
    async with websockets.connect(uri) as websocket:
        print("Connected")
        # create dummy frame
        frame = np.zeros((480, 640, 3), dtype=np.uint8)
        _, buffer = cv2.imencode('.jpg', frame)
        b64 = base64.b64encode(buffer).decode('utf-8')
        
        await websocket.send("data:image/jpeg;base64," + b64)
        print("Sent frame")
        
        response = await websocket.recv()
        print("Received:", response)

asyncio.run(test_ws())
