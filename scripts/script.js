'use strict';
const toTop = document.getElementById('toTop');
// ボタン要素を取得

window.addEventListener('scroll', () => {
  // ユーザーがスクロールするたびに実行
  if (window.scrollY > 200) {
    // 縦スクロール量が200pxを超えたら
    toTop.style.display = 'flex';
    // display:flex にしてボタン表示
  } else {
    // それ以下なら
    toTop.style.display = 'none';
    // ボタンを隠す
  }
});

toTop.addEventListener('click', () => {
  // ボタンがクリックされたら
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // スムーススクロールでページ最上部へ戻る
});


$(function() {
  // サムネイル下の「画像を見る」をクリック時
  $('.show').on('click', function() {
    // クリックした要素と同じ .gourmet-item 内の <img> src を取得
    const src = $(this).siblings('img').attr('src');
    // モーダル内の画像にセット
    $('#modalImg').attr('src', src);
    // モーダルをフェードインで表示
    $('#modal').fadeIn(200);
  });

  // オーバーレイ or 閉じるアイコンでモーダルを閉じる
  $('#modalClose, #modalOverlay').on('click', function() {
    $('#modal').fadeOut(200);
  });
});
