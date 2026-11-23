import os

path = "./public/imagens/cartas"

for nome in os.listdir(path):
    caminho_completo = os.path.join(path, nome)
    if os.path.isfile(caminho_completo):
        print(nome)