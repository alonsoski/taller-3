from flask import Flask, jsonify
from flask_cors import CORS
from qlik_sdk import Auth, AuthType, Config

app = Flask(__name__)
CORS(app)

TENANT = "zgijfvpbdwqe1ug.us.qlikcloud.com"
clientId = "019adb373a700169b55196ce92351d49"
clientSecret = "d4f3f892c0afff19e15005b38fe44f43aa7b22ab305e4be53076bfc8eb6f6392"

client = Auth(
    config=Config(
        auth_type=AuthType.OAuth2,
        host=f"https://{TENANT}",
        client_id=clientId,
        client_secret=clientSecret,
    )
)


@app.route("/test", methods=["GET"])
def test():
    try:

        client.authorize()
        print("asdasasd")
        response = client.rest(path="/users/me")
        print(response.content)
        return jsonify(response)

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/crear_app", methods=["POST"])
def crear_app():
    try:
        client.authorize()

        payload = {
            "attributes": {
                "name": "Mi App Automática",
                "description": "Creada desde Flask con OAuth M2M"
            }
        }
        result = client.rest(
            path="/apps",
            method="POST",
            data=payload
        )
        print(result.content)
        print("--------------------------------------------------------")
        print("--------------------------------------------------------")
        print(result.json())
        return jsonify(result.json())
    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)

