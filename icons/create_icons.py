#!/usr/bin/env python3
"""
Script para crear iconos simples para la extensión What's My IP
Requiere: pip install pillow
"""

from PIL import Image, ImageDraw, ImageFont
import os

def create_icon(size, filename):
    # Crear imagen con fondo transparente
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Colores del gradiente
    color1 = (102, 126, 234)  # #667eea
    color2 = (118, 75, 162)   # #764ba2
    
    # Crear un círculo con gradiente simulado
    center = size // 2
    radius = size // 2 - 2
    
    # Dibujar círculo de fondo
    draw.ellipse([center-radius, center-radius, center+radius, center+radius], 
                 fill=color1, outline=None)
    
    # Dibujar círculo interno más pequeño
    inner_radius = radius - size//8
    draw.ellipse([center-inner_radius, center-inner_radius, center+inner_radius, center+inner_radius], 
                 fill=color2, outline=None)
    
    # Dibujar el ícono de red/IP (puntos conectados)
    dot_size = max(2, size // 16)
    
    # Posiciones de los puntos para formar una red
    positions = [
        (center - radius//2, center - radius//3),
        (center + radius//2, center - radius//3),
        (center, center),
        (center - radius//3, center + radius//2),
        (center + radius//3, center + radius//2)
    ]
    
    # Dibujar puntos
    for pos in positions:
        draw.ellipse([pos[0]-dot_size, pos[1]-dot_size, pos[0]+dot_size, pos[1]+dot_size], 
                     fill='white', outline=None)
    
    # Dibujar líneas conectando los puntos
    line_width = max(1, size // 32)
    connections = [
        (positions[0], positions[2]),  # top-left to center
        (positions[1], positions[2]),  # top-right to center
        (positions[2], positions[3]),  # center to bottom-left
        (positions[2], positions[4])   # center to bottom-right
    ]
    
    for start, end in connections:
        draw.line([start, end], fill='white', width=line_width)
    
    # Guardar imagen
    img.save(filename, 'PNG')
    print(f"Creado: {filename} ({size}x{size})")

def main():
    sizes = [16, 32, 48, 128]
    
    for size in sizes:
        filename = f"icon{size}.png"
        create_icon(size, filename)
    
    print("\n✅ Todos los iconos han sido creados exitosamente!")
    print("📁 Los iconos están listos para usar en la extensión de Chrome.")

if __name__ == "__main__":
    main()