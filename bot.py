from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/chat', methods=['POST'])
def chat():
    user_msg = request.json.get('message', '').lower()

    if 'hello' in user_msg:
        reply = "Hi there! 👋 How can I help you?"
    elif 'bye' in user_msg:
        reply = "Goodbye! 👋"
    else:
        reply = "I'm just a simple bot. Try saying 'hello' or 'bye'!"

    return jsonify({'reply': reply})

if __name__ == '__main__':
    app.run(port=5000)
