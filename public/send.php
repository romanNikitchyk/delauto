<?php
/* Приём заявок с сайта: отправляет письмо на почту владельца.
   Заполните две строки ниже и загрузите файл рядом с index.html. */
$TO   = 'info@YOUR-DOMAIN.by';      // ЗАПОЛНИТЕ: куда приходят заявки
$FROM = 'no-reply@YOUR-DOMAIN.by';  // ЗАПОЛНИТЕ: адрес на вашем домене (отправитель)

header('Content-Type: application/json; charset=utf-8');

function fail($code){ http_response_code($code); echo '{"ok":false}'; exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail(405);

$raw = file_get_contents('php://input');
if ($raw === false || strlen($raw) > 20000) fail(413);
$d = json_decode($raw, true);
if (!is_array($d) || empty($d['text']) || !is_string($d['text'])) fail(400);

/* Защита от частых повторов с одного IP (1 заявка в 20 секунд) */
$ip   = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : 'x';
$mark = sys_get_temp_dir() . '/delauto_' . md5($ip);
if (is_file($mark) && (time() - (int)@filemtime($mark)) < 20) fail(429);
@touch($mark);

$kind = (isset($d['kind']) && $d['kind'] === 'vin') ? 'проверка VIN' : 'заявка';
$text = mb_substr(strip_tags($d['text']), 0, 3000);
$page = isset($d['page']) && is_string($d['page']) ? mb_substr(strip_tags($d['page']), 0, 300) : '';

$subject = '=?UTF-8?B?' . base64_encode('DelAuto: ' . $kind . ' с сайта') . '?=';
$body    = $text . "\n\nСтраница: " . $page . "\nIP: " . $ip . "\nВремя: " . date('d.m.Y H:i:s');
$headers = "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nFrom: DelAuto <" . $FROM . ">\r\n";

if (@mail($TO, $subject, $body, $headers)) { echo '{"ok":true}'; }
else { fail(500); }
