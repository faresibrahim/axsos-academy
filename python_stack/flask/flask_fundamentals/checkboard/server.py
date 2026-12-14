from flask import Flask, render_template

app=Flask(__name__)

@app.route("/")
def index():
  return render_template("index.html")

@app.route("/4")
def eightByFour():
  num=int(4)
  return render_template("index.html", num=num)

@app.route("/<x>/<y>")
def eightByX(x, y):
  numX=int(x)
  numY=int(y)
  return render_template("dynamic.html", numX=numX, numY=numY)

if __name__ == "__main__":
  app.run(debug=True)