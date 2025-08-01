# Instruções de Deploy - Parei de fumar App

## Pré-requisitos
- Conta no GitHub
- Projeto Firebase (opcional, mas recomendado para funcionalidade completa)

## Passos para Deploy no GitHub Pages

### 1. Criar Repositório no GitHub
1. Acesse [GitHub](https://github.com) e faça login
2. Clique em "New repository"
3. Nome sugerido: `parei-de-fumar-app`
4. Marque como público
5. NÃO inicialize com README (já temos um)
6. Clique em "Create repository"

### 2. Conectar Repositório Local ao GitHub
```bash
# Adicionar remote origin (substitua USERNAME pelo seu usuário GitHub)
git remote add origin https://github.com/USERNAME/parei-de-fumar-app.git

# Fazer push do código
git branch -M main
git push -u origin main
```

### 3. Configurar GitHub Pages
1. No repositório GitHub, vá em "Settings"
2. Role até a seção "Pages"
3. Em "Source", selecione "Deploy from a branch"
4. Em "Branch", selecione "main"
5. Em "Folder", selecione "/ (root)"
6. Clique em "Save"

### 4. Ajustar Estrutura para GitHub Pages
O GitHub Pages serve arquivos da raiz do repositório. Você tem duas opções:

#### Opção A: Mover arquivos do frontend para a raiz
```bash
# Mover arquivos do frontend para a raiz
mv frontend/* .
mv frontend/.* . 2>/dev/null || true
rmdir frontend

# Commit das mudanças
git add .
git commit -m "Move frontend files to root for GitHub Pages"
git push
```

#### Opção B: Configurar GitHub Pages para servir da pasta /frontend
1. Nas configurações do GitHub Pages
2. Em "Folder", selecione "/frontend"
3. Salve as configurações

### 5. Configurar Firebase (Opcional)
Para funcionalidade completa com sincronização na nuvem:

1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Crie um novo projeto
3. Ative Authentication, Realtime Database e Cloud Messaging
4. Copie a configuração do projeto
5. Substitua o objeto `firebaseConfig` em `src/js/firebase-config.js`
6. Configure as regras de segurança do banco de dados:

```json
{
  "rules": {
    "users": {
      "$uid": {
        ".read": "$uid === auth.uid",
        ".write": "$uid === auth.uid"
      }
    }
  }
}
```

### 6. Criar Ícones PWA (Opcional)
Para uma experiência completa de PWA, crie ícones nos tamanhos especificados no manifest.json:
- 72x72, 96x96, 128x128, 144x144, 152x152, 192x192, 384x384, 512x512

Coloque-os na pasta `src/assets/icons/`

### 7. Verificar Deploy
1. Aguarde alguns minutos após o push
2. Acesse: `https://USERNAME.github.io/parei-de-fumar-app/`
3. Teste todas as funcionalidades

## URLs Importantes
- **Repositório:** `https://github.com/USERNAME/parei-de-fumar-app`
- **Site:** `https://USERNAME.github.io/parei-de-fumar-app/`
- **Firebase Console:** `https://console.firebase.google.com/`

## Troubleshooting

### Problema: Página não carrega
- Verifique se os arquivos estão na estrutura correta
- Confirme que o GitHub Pages está ativado
- Aguarde até 10 minutos para propagação

### Problema: Firebase não funciona
- Verifique se a configuração está correta
- Confirme se os serviços estão ativados no Firebase
- Verifique as regras de segurança do banco

### Problema: PWA não instala
- Verifique se os ícones existem
- Confirme se o manifest.json está acessível
- Use HTTPS (GitHub Pages fornece automaticamente)

## Atualizações Futuras
Para atualizar o aplicativo:
```bash
# Fazer mudanças no código
git add .
git commit -m "Descrição das mudanças"
git push
```

O GitHub Pages atualizará automaticamente em alguns minutos.

