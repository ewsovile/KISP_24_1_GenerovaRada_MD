# Конспект по Expo

## 1. Create a project
Самый простой способ создать проект — выполнить в терминале команду:
`npx create-expo-app@latest`

## 2. Set up your environment
Для разработки понадобятся:
* Node.js (LTS)
* Редактор кода (например, VS Code)
* Приложение Expo Go на телефоне для тестирования

## 3. Start developing
Запускается проект командой:
`npx expo start`
В терминале появится QR-код, который нужно отсканировать телефоном.

## 4. Next steps
После создания проекта можно настроить сборку (EAS Build), публикацию в сторы (EAS Submit) или обновления «по воздуху» (EAS Update).

## 5. Tools for development
* **Expo CLI** — запускает проект.
* **EAS CLI** — сборка и публикация.
* **Expo Doctor** — проверяет проект на ошибки.

## 6. Navigation
Используется файловая навигация (Expo Router). Всё, что лежит в папке `src/app`, автоматически становится экранами. Файл `_layout.tsx` задаёт, как эти экраны располагаются.
---

# Конспект: Туториал по Expo (StickerSmash)

## Введение
В этом туториале мы создадим универсальное приложение под названием **StickerSmash**, которое будет работать на Android, iOS и Web из одного и того же кода.

## Чему мы научимся:
*   Создавать приложение на TypeScript с помощью стандартного шаблона.
*   Делать двухэкранный интерфейс с нативными вкладками (Expo Router).
*   Верстать интерфейс с помощью flexbox.
*   Создавать нативные кнопки (Expo UI) с учетом различий платформ (Android, iOS, Web).
*   Использовать системный интерфейс для выбора картинки из галереи телефона.
*   Делать пикер эмодзи с помощью нижней панели (bottom sheet) и компонента `<FlatList>`.
*   Добавлять жесты касания для взаимодействия со стикерами.
*   Использовать сторонние библиотеки для создания скриншотов (сохранение в галерею на телефоне или скачивание на ПК).
*   Настраивать статус-бар, экран загрузки (splash screen) и иконку приложения.

## Как проходить туториал:
*   Время на прохождение: около 2 часов.
*   Приложение использует нативный дизайн: **Material 3** на Android, **Liquid Glass** на iOS 26+, и React Native компоненты на Web.
*   Весь код разбит на 8 глав (от создания до финальной настройки).
*   Код, который меняется от шага к шагу, подсвечивается зеленым.

## Главы туториала:
1.  Introduction (Введение)
2.  Create your first app (Создание первого приложения)
3.  Add navigation (Добавление навигации)
4.  Build a screen (Создание экрана)
5.  Use an image picker (Использование выбора изображений)
6.  Create a modal (Создание модального окна)
7.  Add gestures (Добавление жестов)
8.  Take a screenshot (Создание скриншота)
9.  Handle platform differences (Обработка различий платформ)
10. Configure status bar, splash screen and app icon (Настройка статус-бара, экрана загрузки и иконки)

## Пример кода (Hello World):
```javascript
import { StyleSheet, Text, View } from 'react-native';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Hello world!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});