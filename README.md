# Axios API Fetch Example

このプロジェクトは、React と Axios を使用して外部 API からユーザー情報を取得し、表示するシンプルなアプリケーションです。

## 📋 概要

- **フレームワーク**: React + TypeScript
- **HTTP クライアント**: Axios
- **API**: JSONPlaceholder（またはカスタム API）
- **主な機能**: 非同期データ取得、ローディング表示、エラーハンドリング

## 🚀 機能

- ✅ 外部 API からユーザーデータを取得
- ✅ ローディング状態の表示
- ✅ エラーハンドリング
- ✅ TypeScript による型安全性
- ✅ React Hooks（useState, useEffect）の活用

## 📁 プロジェクト構成

```
7_api_axios/
├── node_modules/
├── public/
├── src/
│   ├── App.css
│   ├── App.test.tsx
│   ├── App.tsx              # メインコンポーネント
│   ├── index.css
│   ├── index.tsx            # エントリーポイント
│   ├── logo.svg
│   ├── react-app-env.d.ts
│   ├── reportWebVitals.ts
│   ├── setupTests.ts
│   ├── UserList.tsx         # ユーザー一覧表示コンポーネント
│   └── UserService.ts       # API通信ロジック
├── .gitignore
├── package-lock.json
├── package.json
├── README.md
└── tsconfig.json
```

### 主要ファイル

- **App.tsx**: アプリケーションのメインコンポーネント
- **UserList.tsx**: ユーザー情報を取得・表示するコンポーネント
- **UserService.ts**: Axios を使った API 通信のロジック
- **index.tsx**: React アプリのエントリーポイント

## 🛠️ セットアップ

### 必要な環境

- Node.js（v14 以上推奨）
- npm または yarn

### インストール

```bash
# プロジェクトディレクトリに移動
cd 7_api_axios

# 依存パッケージをインストール
npm install

# または
yarn install
```

### 必要なパッケージ

```bash
# Axios のインストール（まだの場合）
npm install axios

# TypeScript の型定義（必要に応じて）
npm install --save-dev @types/react @types/react-dom
```

## 🎯 使い方

### 開発サーバーの起動

```bash
npm start
# または
yarn start
```

ブラウザで `http://localhost:3000` を開くと、アプリケーションが表示されます。

### ビルド

```bash
npm run build
# または
yarn build
```

## 📝 コード説明

### App.tsx

アプリケーションのエントリーポイントです。タイトルと `UserList` コンポーネントを表示します。

```typescript
import UserList from './UserList';

const App: React.FC = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Axios API Fetch Example</h1>
      <UserList />
    </div>
  );
};
```

### UserList.tsx

ユーザー情報を取得して表示するコンポーネントです。

**主な機能:**

- `useState` でユーザーデータ、ローディング状態、エラー状態を管理
- `useEffect` でコンポーネントマウント時にデータを取得
- 状態に応じた条件付きレンダリング

```typescript
const [users, setUsers] = useState<User[]>([]);
const [loading, setLoading] = useState<boolean>(true);
const [error, setError] = useState<string | null>(null);

useEffect(() => {
  const getUsers = async () => {
    try {
      setLoading(true);
      const data = await fetchUsers();
      setUsers(data);
    } catch (err) {
      setError('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };
  getUsers();
}, []);
```

### UserService.ts

API 通信のロジックを担当します（実装例）。

```typescript
import axios from 'axios';

export interface User {
  id: number;
  name: string;
  email: string;
}

export const fetchUsers = async (): Promise<User[]> => {
  const response = await axios.get(
    'https://jsonplaceholder.typicode.com/users'
  );
  return response.data;
};
```

## 🔄 データフロー

1. **マウント**: `UserList` コンポーネントがマウントされる
2. **API 呼び出し**: `useEffect` が `fetchUsers()` を実行
3. **ローディング**: `loading` が `true` の間、"Loading..." を表示
4. **成功**: データ取得成功時、ユーザー一覧を表示
5. **エラー**: データ取得失敗時、エラーメッセージを表示

## 🎨 カスタマイズ

### API エンドポイントの変更

`UserService.ts` の URL を変更することで、別の API からデータを取得できます。

```typescript
const response = await axios.get('https://your-api-endpoint.com/users');
```

### 表示項目の追加

`User` インターフェースと表示部分を変更することで、追加の情報を表示できます。

```typescript
export interface User {
  id: number;
  name: string;
  email: string;
  phone: string; // 追加
  website: string; // 追加
}
```

## 📚 学習ポイント

このプロジェクトで学べること:

- ✅ Axios を使った HTTP リクエスト
- ✅ async/await による非同期処理
- ✅ React Hooks（useState, useEffect）の使い方
- ✅ TypeScript による型定義
- ✅ エラーハンドリングとローディング状態の管理
- ✅ 条件付きレンダリング

## 🐛 トラブルシューティング

### CORS エラーが発生する場合

開発環境で CORS エラーが発生する場合は、プロキシ設定を `package.json` に追加します。

```json
{
  "proxy": "https://jsonplaceholder.typicode.com"
}
```

### Axios がインストールされていない場合

```bash
npm install axios
```

## 📖 参考リンク

- [React 公式ドキュメント](https://react.dev/)
- [Axios 公式ドキュメント](https://axios-http.com/)
- [TypeScript 公式ドキュメント](https://www.typescriptlang.org/)
- [JSONPlaceholder（テスト用 API）](https://jsonplaceholder.typicode.com/)

## 📄 ライセンス

MIT

## 👤 作成者

学習用サンプルプロジェクト

---

**Happy Coding! 🚀**
