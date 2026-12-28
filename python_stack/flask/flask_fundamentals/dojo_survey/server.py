from flask import Flask, render_template, request, redirect

app=Flask(__name__)

@app.route("/")
def survey():
  return render_template("index.html")

@app.route('/info', methods=['POST'])
def info():
  fullName=request.form['fullName']
  location=request.form['location']
  language=request.form['language']
  comment=request.form['comment']

  return render_template("info.html", fullName=fullName, location=location, language=language, comment=comment)



if __name__ == "__main__":
  app.run(debug=True)