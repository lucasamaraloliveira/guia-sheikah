
import random
import os

regions = [
    ("Grande Planalto", 18),
    ("Picos Gêmeos", 53),
    ("Necluda", 68),
    ("Lanayru", 62),
    ("Faron", 56),
    ("Lago", 92),
    ("Wasteland", 71),
    ("Gerudo", 36),
    ("Hyrule Central", 113),
    ("Ridgeland", 80),
    ("Tabantha", 37),
    ("Hebra", 73),
    ("Grande Floresta de Hyrule", 35),
    ("Eldin", 45),
    ("Akkala", 61)
]

hints = [
    "Levante a pedra escondida no topo da colina.",
    "Complete o círculo de pedras no chão.",
    "Siga a trilha de flores amarelas.",
    "Mergulhe no anel de vitórias-régias no lago.",
    "Atire na semente voadora (balão) escondida.",
    "Resolva o quebra-cabeça de blocos magnéticos.",
    "Coloque o fruto correto na bacia da estátua.",
    "Destrua o jarro escondido no tronco da árvore.",
    "Suba no topo da estrutura mais alta da área.",
    "Corra através do portal de luz no tempo limite.",
    "Derreta o bloco de pólen/gelo para revelar o Korok.",
    "Mova a placa de metal e levante a pedra embaixo.",
    "Atire na noz escondida em um buraco de árvore.",
    "Empurre a pedra redonda para dentro do buraco no chão.",
    "Complete o padrão idêntico nas três árvores frutíferas."
]

content = "import { KorokSeed } from '../types';\n\nexport const ALL_KOROKS: KorokSeed[] = [\n"

count = 1
for region_name, total in regions:
    for i in range(1, total + 1):
        hint = random.choice(hints)
        content += f"    {{ id: 'k-{count}', region: '{region_name}', description: '{hint} (#{i})', collected: false }},\n"
        count += 1

content += "];\n"

with open('korokData_temp.ts', 'w', encoding='utf-8') as f:
    f.write(content)

print("Temp file created.")
