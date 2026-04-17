"""
Model handler service — GestureCNN.

Currently returns mock predictions.
Replace the `predict_frame()` internals with a real
PyTorch / TensorFlow model in Phase 5.
"""

from __future__ import annotations

import random
import numpy as np


# Mock gesture labels — replace with real class labels once the model is trained
_MOCK_GESTURES: list[str] = [
    "Hello",
    "Thumbs Up",
    "Thumbs Down",
    "Peace",
    "Open Hand",
    "Fist",
    "Pointing",
    "OK",
]


class GestureCNN:
    """
    Gesture recognition service.

    Phase 1/2: Returns mock predictions.
    Phase 5+:  Loads a trained CNN and runs real inference.
    """

    def __init__(self) -> None:
        """Initialise the model (currently no weights to load)."""
        self._labels = _MOCK_GESTURES
        print("[GestureCNN] Initialised — using mock predictions.")

    def predict_frame(self, frame_array: np.ndarray) -> str:
        """
        Predict the gesture present in a single BGR frame.

        Args:
            frame_array: OpenCV BGR image as a NumPy array.

        Returns:
            A human-readable gesture label string.
        """
        # TODO (Phase 5): Run actual model inference here.
        # e.g. preprocess → model.forward(tensor) → argmax → label
        _ = frame_array  # unused until real model is wired in
        return random.choice(self._labels)


# ---------------------------------------------------------------------------
# Global singleton — import this in route handlers
# ---------------------------------------------------------------------------
cnn_service = GestureCNN()
