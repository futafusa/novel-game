# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

React ベースの簡単なノベルゲーム。テキストがクリック/タップで順次表示されるシンプルな仕組み。

## Technology Stack

- **Frontend**: React + Vite
- **Story Data**: JSON format (`public/story.json`)

## Development Commands

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev

# ビルド
npm run build

# ビルドのプレビュー
npm run preview
```

## Project Structure

- `src/App.jsx` - メインのノベルゲームコンポーネント
- `src/App.css` - ノベルゲーム用のスタイル
- `public/story.json` - ストーリーデータ（シーン管理）

## Story Data Format

`public/story.json` でストーリーを管理:

```json
{
  "scenes": [
    {
      "id": 1,
      "text": "表示するテキスト"
    }
  ]
}
```

## Key Features

- クリック/タップで次のシーンへ進行
- JSON からストーリーを動的に読み込み
- レスポンシブデザイン（モバイル対応）
- 最後のシーンでは続行インジケーター非表示
