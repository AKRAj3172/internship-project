#!/usr/bin/env python3
"""
Script to handle profile image update
The image file should be placed in assets/profile.jpg
"""

import os
from pathlib import Path

# Verify assets directory exists
assets_dir = Path("assets")
assets_dir.mkdir(exist_ok=True)

profile_path = assets_dir / "profile.jpg"

# Check if profile image exists
if profile_path.exists():
    file_size = profile_path.stat().st_size
    print(f"✓ Profile image found: {profile_path}")
    print(f"✓ File size: {file_size} bytes")
else:
    print(f"⚠ Profile image not found at {profile_path}")
    print(f"Please place your profile photo as: {profile_path.absolute()}")
