<?php
set_time_limit(0);
// Включване на WebSocket библиотеката
require 'class.PHPWebSocket.php';

// Функция която да се извика при получаване на съобщение по WebSocket
function wsOnMessage($clientID, $message, $messageLength, $binary) {
	global $Server;
    // Ако потребителят прекъсва връзката
	if ($message == "quit") {
		$Server->wsSend($clientID, "Connection closed.");
		$Server->wsClose($clientID);
		return;
	}
    
	try {
		preg_match('/^[0-9\+\-\*\/\s]+$/', $message, $matches);
        // Проверка дали изразът е математически
		if ($matches) {
            // Изчисляване на израза
			$result = eval("return ($message);");
            // Връщане на съобщение със изчислената стойност
			$Server->wsSend($clientID, "[Server] $message = $result");
		} else {
			throw new Exception();
		}
	} catch (Exception $ex) {
        // Ако изразът не е математически и не може да бъде изчислен
		$Server->wsSend($clientID, "[Server] Cannot calculate this expression");
	}
}

// Създаване на нов WebSocket сървър
$Server = new PHPWebSocket();
// Посочване на функцията, която да се извика при получаване на съобщение
$Server->bind('message', 'wsOnMessage');
// Стартиране на сървъра на порт 9300 на локалният хост
$Server->wsStartServer('127.0.0.1', 9300);
?>
