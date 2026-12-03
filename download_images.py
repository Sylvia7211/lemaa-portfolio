#!/usr/bin/env python3
"""
Image Downloader for Lemayian Portfolio
Downloads educational and healthcare images for the portfolio
"""

import os
import urllib.request
from pathlib import Path

# Define the images directory
IMAGES_DIR = Path(__file__).parent / "assets" / "images"
IMAGES_DIR.mkdir(parents=True, exist_ok=True)

# Image URLs - using free sources (Unsplash, Pexels, Pixabay)
IMAGES = {
    "kabarak.jpg": {
        "urls": [
            "https://images.unsplash.com/photo-1541537541040-0db8e7209c47?w=600&h=300&fit=crop",  # University campus
            "https://images.pexels.com/photos/4145190/pexels-photo-4145190.jpeg?auto=compress&cs=tinysrgb&w=600",  # Building campus
        ],
        "description": "Kabarak University Campus"
    },
    "slide1.jpg": {
        "urls": [
            "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&h=500&fit=crop",  # Healthcare professionals
            "https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=500",  # Medical work
        ],
        "description": "Healthcare/Medical Education"
    },
    "slide2.jpg": {
        "urls": [
            "https://images.unsplash.com/photo-1530026405186-a23a8461ab8c?w=500&h=500&fit=crop",  # Laboratory work
            "https://images.pexels.com/photos-4195325/pexels-photo-4195325.jpeg?auto=compress&cs=tinysrgb&w=500",  # Pharmacy
        ],
        "description": "Pharmaceutical/Lab Work"
    },
    "slide3.jpg": {
        "urls": [
            "https://images.unsplash.com/photo-1559618666-38bff3a4ae8d?w=500&h=500&fit=crop",  # Community health
            "https://images.pexels.com/photos-3808060/pexels-photo-3808060.jpeg?auto=compress&cs=tinysrgb&w=500",  # Group collaboration
        ],
        "description": "Community Service"
    },
    "slide4.jpg": {
        "urls": [
            "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&h=500&fit=crop",  # Medical innovation
            "https://images.pexels.com/photos-5632400/pexels-photo-5632400.jpeg?auto=compress&cs=tinysrgb&w=500",  # Research
        ],
        "description": "Innovation/Research"
    }
}

def download_image(filename, urls, description):
    """Download image from URLs with fallback"""
    filepath = IMAGES_DIR / filename
    
    # Skip if already exists
    if filepath.exists():
        size_kb = filepath.stat().st_size / 1024
        print(f"✓ {filename:20} already exists ({size_kb:.1f} KB)")
        return True
    
    for i, url in enumerate(urls, 1):
        try:
            print(f"  Downloading {filename} ({description})... Attempt {i}/{len(urls)}")
            urllib.request.urlretrieve(url, filepath)
            size_kb = filepath.stat().st_size / 1024
            print(f"  ✓ {filename:20} downloaded ({size_kb:.1f} KB)")
            return True
        except Exception as e:
            print(f"  ✗ Attempt {i} failed: {str(e)[:50]}")
            # Remove incomplete file
            if filepath.exists():
                filepath.unlink()
    
    print(f"✗ {filename:20} - All download attempts failed")
    return False

def main():
    """Main function"""
    print("=" * 70)
    print("Lemayian Portfolio - Image Downloader")
    print("=" * 70)
    print(f"\nTarget directory: {IMAGES_DIR}\n")
    
    success_count = 0
    total_count = len(IMAGES)
    
    for filename, data in IMAGES.items():
        if download_image(filename, data["urls"], data["description"]):
            success_count += 1
        print()
    
    print("=" * 70)
    print(f"Summary: {success_count}/{total_count} images ready")
    print("=" * 70)
    
    if success_count == total_count:
        print("\n✓ All images downloaded successfully!")
        print("Your portfolio is ready to use.")
    else:
        print(f"\n⚠ {total_count - success_count} image(s) still needed.")
        print("Please download them manually from sources listed in IMAGES_SETUP.md")
    
    print("\nPlease refresh your browser to see the changes.")

if __name__ == "__main__":
    main()
