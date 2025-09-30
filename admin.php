<?php
$dosya = 'yorumlar.txt';
// Yorum silme
if (isset($_GET['sil'])) {
    $sil_id = intval($_GET['sil']);
    if (file_exists($dosya)) {
        $satirlar = file($dosya, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        if (isset($satirlar[$sil_id])) {
            unset($satirlar[$sil_id]);
            file_put_contents($dosya, implode("\n", $satirlar) . "\n");
        }
    }
    header('Location: admin.php');
    exit;
}
// Yorumları listele
$satirlar = file_exists($dosya) ? file($dosya, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) : [];
echo '<!DOCTYPE html><html lang="tr"><head><meta charset="UTF-8"><title>Yönetim Paneli</title><style>body{font-family:sans-serif;background:#f4f4f4;} .container{max-width:700px;margin:40px auto;background:#fff;padding:30px;border-radius:10px;box-shadow:0 2px 12px #ccc;} h1{color:#ff9800;} .yorum-kart{background:#fffbe7;border-radius:8px;padding:14px 18px;margin-bottom:14px;box-shadow:0 2px 8px #ff9800;} .yorum-isim{font-weight:bold;color:#ff9800;} .yorum-tarih{float:right;font-size:0.9em;color:#aaa;} .sil-btn{background:#ff5e62;color:#fff;border:none;padding:6px 14px;border-radius:5px;cursor:pointer;font-weight:bold;float:right;margin-left:10px;} .sil-btn:hover{background:#d32f2f;}</style></head><body><div class="container"><h1>Yönetim Paneli</h1>';
if (count($satirlar) === 0) {
    echo '<p>Henüz hiç yorum yok.</p>';
} else {
    foreach ($satirlar as $i => $satir) {
        list($isim, $yorum, $tarih) = explode('|', $satir);
        echo '<div class="yorum-kart">';
        echo '<span class="yorum-isim">'.htmlspecialchars($isim).'</span>';
        echo '<span class="yorum-tarih">'.htmlspecialchars($tarih).'</span>';
        echo '<form method="get" style="display:inline;"><button class="sil-btn" name="sil" value="'.$i.'" onclick="return confirm(\'Yorumu silmek istediğine emin misin?\');">Sil</button></form>';
        echo '<div style="margin-top:8px;">'.nl2br(htmlspecialchars($yorum)).'</div>';
        echo '</div>';
    }
}
echo '</div></body></html>';
