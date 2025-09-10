# 1. Lista com 12 temperaturas
temperaturas = [18, 22, 25, 30, 15, 28, 35, 19, 21, 29, 31, 17]

# 2. Listas vazias para classificação
frios = []
agradaveis = []
quentes = []

# 3. Laço para percorrer as temperaturas
for temperatura in temperaturas:
    
    # 4. Condições para adicionar na lista correta
    if temperatura < 20:
        frios.append(temperatura)
    elif temperatura < 30:
        agradaveis.append(temperatura)
    else:
        quentes.append(temperatura)

# 5. Exibir as listas
print("Frios:", frios)
print("Agradáveis:", agradaveis)
print("Quentes:", quentes)
