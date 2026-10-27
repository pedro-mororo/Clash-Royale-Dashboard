import os
import cv2
import time
import numpy as np
import pyautogui

cardsInDeckFolder = "CartasNoDeck"

minimumPrecision = 10.0

files = os.listdir(cardsInDeckFolder)

def scanCurrentHand():
    screenshot = pyautogui.screenshot()
    game_image = cv2.cvtColor(np.array(screenshot), cv2.COLOR_RGB2BGR)

    detected_cards = []

    for file_name in files:

        if file_name.endswith(".png") or file_name.endswith(".jpg"):
            
            path = os.path.join(cardsInDeckFolder, file_name)

            card_image = cv2.imread(path)
            
            card_name = os.path.splitext(file_name)[0]

            result = cv2.matchTemplate(game_image, card_image, cv2.TM_CCOEFF_NORMED)
            
            _min_val, max_val, _min_loc, max_loc = cv2.minMaxLoc(result)
            
            howSure = max_val * 100
            
            if howSure >= minimumPrecision:
                detected_cards.append({
                    "name": card_name,
                    "position": max_loc
                })
                print(f"Achei a carta {card_name} com {howSure}% de certeza")
    return detected_cards

time.sleep(3)

print("Escaneando a tela agora...")
minha_mao = scanCurrentHand()

print("\n--- RESULTADO FINAL DO SCANNER ---")
if len(minha_mao) == 0:
    print("❌ Nenhuma carta do seu deck foi identificada na tela. Verifique os recortes!")
else:
    print(f"O Python identificou {len(minha_mao)} carta(s) na sua mão:")
    for carta in minha_mao:
        print(f"-> {carta['name']} na posição de tela {carta['position']}")

