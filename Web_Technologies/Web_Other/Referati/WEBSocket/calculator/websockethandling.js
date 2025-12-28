var Server;

function log ( text ) {
    $log = document.getElementById( 'log' );
    $log.append( ( $log.value ? "\n" : '' ) + text );
}

function send ( text ) {
    Server.send( 'message', text );
}

( function () {
    log( 'Connecting...' );
    Server = new WebSocketConnection( 'ws://127.0.0.1:9300' );

    document.getElementById( 'message' ).addEventListener( 'keypress', function ( e ) {
        if ( e.keyCode == 13 && this.value ) {
            log( '[You] ' + this.value );
            send( this.value );
            e.currentTarget.value = "";
        }
    } );
    
    Server.bind( 'open', function () {
        log( "Connected." );
    } );
    
    Server.bind( 'close', function ( data ) {
        log( "Disconnected." );
    } );
    
    Server.bind( 'message', function ( payload ) {
        log( payload );
    } );
    
    Server.connect();
}() );
