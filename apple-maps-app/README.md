# Apple Maps App - React Native + Expo

App React Native com Expo e TypeScript inspirado no Apple Maps, com mapa em tela cheia e Search Bottom Sheet com efeito glassmorphism.

## 🎯 Features

- ✅ Mapa em tela cheia (MapView com tipo satélite)
- ✅ Bottom Sheet com blur/glassmorphism
- ✅ Busca de locais com filtro em tempo real
- ✅ Snap points suaves (18%, 45%, 85%)
- ✅ Animação ao selecionar local
- ✅ UI minimalista estilo Apple
- ✅ Safe area respeitada
- ✅ TypeScript

## 📦 Dependências

```json
{
  "expo": "~51.0.0",
  "react": "18.2.0",
  "react-native": "0.74.0",
  "react-native-maps": "1.14.0",
  "expo-blur": "~13.0.2",
  "@gorhom/bottom-sheet": "^4.6.0",
  "react-native-gesture-handler": "~2.16.0",
  "react-native-reanimated": "~3.10.0",
  "react-native-safe-area-context": "4.10.0"
}
```

## 🚀 Instalação

### 1. Instalar dependências

```bash
cd apple-maps-app
npm install
```

### 2. Configurar API do Google Maps (Opcional)

Para usar mapas no Android e recursos avançados no iOS, você precisa de uma API key do Google Maps:

**Android:**
Edite `app.json` e adicione sua chave em:
```json
"android": {
  "config": {
    "googleMaps": {
      "apiKey": "SUA_CHAVE_ANDROID_AQUI"
    }
  }
}
```

**iOS:**
Edite `app.json` e adicione sua chave em:
```json
"ios": {
  "config": {
    "googleMapsApiKey": "SUA_CHAVE_IOS_AQUI"
  }
}
```

> **Nota:** O app funciona com o mapa padrão do sistema mesmo sem a API key, mas alguns recursos podem ser limitados.

### 3. Rodar o projeto

```bash
npx expo start
```

Ou com opções específicas:

```bash
# iOS
npx expo start --ios

# Android
npx expo start --android

# Web (limitado para mapas)
npx expo start --web
```

## 📱 Executar no Expo Go

1. Instale o **Expo Go** no seu dispositivo:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Android Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Execute `npx expo start`

3. Escaneie o QR code que aparece no terminal:
   - **iOS:** Use o app Câmera nativo
   - **Android:** Use o próprio app Expo Go

> **⚠️ IMPORTANTE:** `react-native-maps` e alguns recursos de blur podem não funcionar perfeitamente no Expo Go. Para produção, considere criar um **Development Build** (veja próxima seção).

## 🏗️ Development Build (Recomendado para produção)

Se você precisar de funcionalidades nativas completas (mapas customizados, plugins nativos), crie um Development Build:

```bash
# Instalar EAS CLI
npm install -g eas-cli

# Login no Expo
eas login

# Configurar projeto
eas build:configure

# Build para desenvolvimento
eas build --profile development --platform ios
# ou
eas build --profile development --platform android

# Após o build, instalar no dispositivo
```

## 📂 Estrutura de Arquivos

```
apple-maps-app/
├── App.tsx                          # Componente principal com MapView
├── app.json                         # Configuração do Expo
├── package.json                     # Dependências
├── tsconfig.json                    # Configuração TypeScript
├── babel.config.js                  # Configuração Babel
├── src/
│   ├── components/
│   │   └── SearchBottomSheet.tsx   # Bottom Sheet com busca e blur
│   └── data/
│       └── mockPlaces.ts           # Dados mock dos locais
└── assets/                          # Imagens e ícones
```

## 🎨 Características Visuais

### Bottom Sheet
- **Snap points:** 18% (recolhido), 45% (meio), 85% (expandido)
- **Blur:** Usa `expo-blur` com `BlurView` (glassmorphism)
- **Handle:** Alça discreta no topo
- **Transparente:** Não bloqueia a visualização do mapa

### Search Input
- Barra de busca com blur
- Ícone de lupa e avatar circular
- Bordas arredondadas e sombras suaves
- Filtragem em tempo real

### Mapa
- Tipo satélite por padrão
- Botões de controle flutuantes (2D/recentralizar)
- Safe area respeitada
- Animações suaves ao selecionar local

## 🎯 Como Usar

1. **Buscar:** Digite no campo de busca para filtrar locais
2. **Selecionar:** Toque em um resultado para centralizar o mapa
3. **Arrastar:** Puxe o bottom sheet para cima/baixo
4. **Recentralizar:** Use o botão ⌖ para voltar à posição inicial

## 🐛 Troubleshooting

### Mapas não aparecem
- Verifique se adicionou a API key do Google Maps no `app.json`
- No iOS, pode usar Apple Maps sem API key
- No Android, a API key é obrigatória

### Bottom Sheet não funciona
- Certifique-se de que `react-native-reanimated` está configurado no `babel.config.js`
- Reinicie o bundler: `npx expo start -c`

### Erro de "Reanimated 2 failed to create a worklet"
- Verifique se o plugin está no `babel.config.js`:
```js
plugins: ['react-native-reanimated/plugin']
```
- Limpe o cache: `npx expo start -c`

## 📝 Próximos Passos (Opcional)

- [ ] Adicionar marcadores no mapa
- [ ] Integrar com API real de lugares (Google Places, Mapbox)
- [ ] Implementar geolocalização do usuário
- [ ] Adicionar rotas e direções
- [ ] Dark mode
- [ ] Salvar locais favoritos

## 📄 Licença

MIT

---

Desenvolvido com ❤️ usando React Native + Expo
