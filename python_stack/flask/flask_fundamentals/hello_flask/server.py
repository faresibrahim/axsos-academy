from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def index():
  return render_template("index.html", phrase="hello", times=5)

@app.route('/Champion')
def champion():
  return "Champion!"

@app.route('/say/<name>')
def say(name):
  return f"Hi {name}"

@app.route('/repeat/<num>/<word>')
def repeat(num, word):
  return f"{word} {num} times"

if __name__ == "__main__":
  app.run(debug=True)
