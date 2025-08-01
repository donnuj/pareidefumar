# Parei de fumar — App de Apoio para Parar de Fumar

Este é um aplicativo web desenvolvido para apoiar pessoas que decidiram parar de fumar, enviando mensagens motivacionais e informativas com base em marcos temporais cientificamente reconhecidos. O aplicativo também incorpora dados de estudos sobre mudanças de humor e fases de abstinência para personalizar a experiência do usuário.

## Tecnologias Utilizadas:

### Frontend:
- HTML5, CSS3 e JavaScript Vanilla
- Hospedado gratuitamente via GitHub Pages
- Interface responsiva e acessível
- Comunicação com backend via Firebase SDK

### Backend:
- Firebase Realtime Database (free tier) para armazenar datas de início de abstinência dos usuários e dados mínimos.
- Firebase Authentication (anônimo ou por e-mail) para identificar usuários de forma simples.
- Firebase Cloud Messaging para notificações push motivacionais (limitado ao plano gratuito).

## Funcionalidades Principais:
- Registro do dia em que o usuário parou de fumar.
- Linha do tempo com benefícios fisiológicos e mentais, exibidos com base no tempo de abstinência.
- Envio automático de mensagens motivacionais com base em marcos (push ou in-app).
- Design intuitivo e amigável, focado na motivação e progressão.
- Compatível com dispositivos móveis e desktop.

## Limitações (versão gratuita):
- Notificações push podem ser limitadas conforme as restrições do Firebase gratuito.
- Banco de dados otimizado para leitura leve e escrita controlada.
- Sem uso de Firestore avançado ou APIs pagas.

## Controle de Código:
- Repositório público no GitHub.
- Branch principal com GitHub Actions para validação de builds (se necessário).
- GitHub Pages configurado para deploy contínuo do frontend.


