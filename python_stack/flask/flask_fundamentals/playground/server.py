from flask import Flask, render_template

app=Flask(__name__)

@app.route("/")
def index(): 
  return render_template("index.html")

@app.route("/play")
def level1():
  return render_template("level1.html")

@app.route("/play/<x>")
def level2(x):
  num = int(x)
  return render_template("level2.html", times=num)

@app.route("/play/<x>/<color>")
def level3(x, color):
  num=int(x)
  return render_template("level3.html", times=num, color=color)


if __name__ == "__main__":
  app.run(debug=True)