import time
import pyautogui

print("Move o cursor para a última barra de elixir fi.")

time.sleep(5)

x, y = pyautogui.position()
color = pyautogui.pixel(x, y)

print(f"Posição do mouse: X={x}, Y={y}")
print(f"Cor do pixel em formato RGB: {color}")
