import { useState, useEffect } from 'react'

// ★ 文字送り速度の設定（ミリ秒）
const TEXT_SPEED = 40 // この数値を変更すると文字表示速度が変わります

function App() {
  const [scenes, setScenes] = useState([])
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [displayedText, setDisplayedText] = useState('')
  const [isAnimating, setIsAnimating] = useState(false)
  const [currentScale, setCurrentScale] = useState(1)
  const [nextScale, setNextScale] = useState(null)

  useEffect(() => {
    fetch('/assets/story/story.json')
      .then(response => response.json())
      .then(data => {
        setScenes(data.scenes)
        setLoading(false)
      })
      .catch(error => {
        console.error('ストーリーデータの読み込みに失敗しました:', error)
        setLoading(false)
      })
  }, [])

  // シーンが変わったら文字送りアニメーションと背景切り替え
  useEffect(() => {
    if (scenes.length === 0) return

    const currentScene = scenes[currentSceneIndex]
    const totalScenes = scenes.length
    const newScale = 1 + (currentSceneIndex / (totalScenes - 1))

    // 次の背景スケールを設定してフェードイン開始
    setNextScale(newScale)

    // フェード完了後、次のスケールを現在のスケールにする
    setTimeout(() => {
      setCurrentScale(newScale)
      setNextScale(null)
    }, 800)

    // 文字送りアニメーション
    setDisplayedText('')
    setIsAnimating(true)

    let currentIndex = 0
    const intervalId = setInterval(() => {
      if (currentIndex < currentScene.text.length) {
        setDisplayedText(currentScene.text.slice(0, currentIndex + 1))
        currentIndex++
      } else {
        setIsAnimating(false)
        clearInterval(intervalId)
      }
    }, TEXT_SPEED)

    return () => clearInterval(intervalId)
  }, [currentSceneIndex, scenes])

  const handleClick = () => {
    // アニメーション中の場合は即座に全文表示
    if (isAnimating) {
      setDisplayedText(scenes[currentSceneIndex].text)
      setIsAnimating(false)
      return
    }

    // 次のシーンへ進む
    if (currentSceneIndex < scenes.length - 1) {
      const nextIndex = currentSceneIndex + 1
      setCurrentSceneIndex(nextIndex)
    }
  }

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat cursor-pointer select-none"
           style={{ backgroundImage: "url('/assets/images/sample2.png')" }}>
        読み込み中...
      </div>
    )
  }

  if (scenes.length === 0) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat cursor-pointer select-none"
           style={{ backgroundImage: "url('/assets/images/sample2.png')" }}>
        ストーリーが見つかりません
      </div>
    )
  }

  const isLastScene = currentSceneIndex === scenes.length - 1

  return (
    <div
      className="relative w-full h-screen flex items-center justify-center cursor-pointer select-none overflow-hidden"
      onClick={handleClick}
    >
      {/* 現在の背景（ベース） */}
      <div
        className="absolute inset-0 bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/images/sample2.png')",
          backgroundSize: `${currentScale * 100}%`
        }}
      />

      {/* 次の背景（フェードイン） */}
      {nextScale !== null && (
        <div
          className="absolute inset-0 bg-center bg-no-repeat animate-fade-in"
          style={{
            backgroundImage: "url('/assets/images/sample2.png')",
            backgroundSize: `${nextScale * 100}%`
          }}
        />
      )}

      {/* テキストコンテンツ */}
      <div className="relative z-10 w-[90%] max-w-[800px] px-10 py-10">
        <p className="text-white text-2xl leading-relaxed m-0 text-left min-h-[80px]">
          {displayedText}
        </p>
        {!isLastScene && !isAnimating && (
          <div className="text-center text-gray-400 text-xl mt-5 animate-bounce">
            ▼
          </div>
        )}
      </div>
    </div>
  )
}

export default App
