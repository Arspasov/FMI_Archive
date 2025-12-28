class WebSocketConnection {
	constructor( url ) {
		this.url = url;
		this.callbacks = {};
		this.conn;
	}

	bind(event_name, callback) {
		this.callbacks[event_name] = this.callbacks[event_name] || [];
		this.callbacks[event_name].push( callback );
		return this;
	};

	send(event_name, event_data) {
		this.conn.send( event_data );
		return this;
	};

	connect() {
		this.conn = new WebSocket(this.url);
		this.conn.onmessage = (evt) => {
			this.dispatch('message', evt.data);
		};

		this.conn.onclose = () => {
			this.dispatch( 'close', null);
		};

		this.conn.onopen = () => {
			this.dispatch('open', null);
		};
	};

	disconnect() {
		this.conn.close();
	};

	dispatch(event_name, message) {
		var chain = this.callbacks[event_name];
		if (typeof chain != 'undefined') {
			for (var i = 0; i < chain.length; i++) {
				chain[i](message);
			}
		}
	};
}
