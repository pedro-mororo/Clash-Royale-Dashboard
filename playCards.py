import time
import pyautogui
import random

#1° Carta na mão:
Card1XPosition = 657
Card1YPosition = 651

#Posição na Arena:
ArenaXPosition = 702
ArenaYPosition = 443

def UseFirstCardInHand():
    print("Jogando sei lá o que não sei aonde!")

    pyautogui.click(Card1XPosition, Card1YPosition)

    sleepTime = random.uniform(0.1, 1)

    time.sleep(sleepTime)

    newArenaXposition = random.randint(ArenaXPosition - 15, ArenaXPosition + 15)
    newArenaYposition = random.randint(ArenaYPosition - 15, ArenaYPosition + 15)

    pyautogui.click(newArenaXposition, newArenaYposition)

