import time
import pyautogui

print("Iniciando Ultron...")
time.sleep(3)

print("teste de print da tela:")

screenshot = pyautogui.screenshot()

screenshot.save("printDoJogo.png")

print("Acho que foi.")