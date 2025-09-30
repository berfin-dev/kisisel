<?php
$dosya = 'yorumlar.txt';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $isim = htmlspecialchars(trim($_POST['isim']));
    $yorum = htmlspecialchars(trim($_POST['yorum']));
    if ($isim && $yorum) {
        $satir = "$isim|$yorum|".date('d.m.Y H:i')."\n";
        file_put_contents($dosya, $satir, FILE_APPEND);
    }
    // Yorum gönderildikten sonra sayfayı yenile
    header('Location: ' . $_SERVER['HTTP_REFERER']);
    exit;
}
if (file_exists($dosya)) {
    $satirlar = file($dosya, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach (array_reverse($satirlar) as $satir) {
        list($isim, $yorum, $tarih) = explode('|', $satir);
        echo '<div class="yorum-kart">';
        echo '<span class="yorum-isim">'.htmlspecialchars($isim).'</span>';
        echo '<span class="yorum-tarih" style="float:right;font-size:0.9em;color:#aaa;">'.htmlspecialchars($tarih).'</span>';
        echo '<div class="yorum-metin">'.nl2br(htmlspecialchars($yorum)).'</div>';
        echo '</div>';
    }
}
?>
