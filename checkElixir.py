import time
import pyautogui

from playCards import UseFirstCardInHand

XPos = 906
YPos = 711

elixirColor = (211, 47, 215)

print("Hora do show! Iniciando: ")

time.sleep(3)

while True:
    currentColor = pyautogui.pixel(XPos, YPos)

    if currentColor == elixirColor:
        print("Posso jogar a carta, elixir no máximo!")
        UseFirstCardInHand()
    else:
        print("Ainda não!")

    time.sleep(1)
    