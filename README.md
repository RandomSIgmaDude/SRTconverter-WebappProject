# WARNING! UNFINISHED DONT DO ANYTHING THIS SHIW TELLS YOU TO DO



# ---------- FOR TEAM READ THIS

# assume you done the pull request
# 1. create .venv
# 2. activate
# 3. download what in requitements.txt
# 4. fnished the setup

# to run backend first go to folder where .venv located, activate and run the app.py normally
# to run frontend go to frontend folder and say 'npm run dev'

# ------------



#  --------
#    venv
#  --------

# NOTE:
# download everything while in venv

# create .venv command:
py -m venv .venv

# update / create requirments command:
pip freeze > requirements.txt

# .venv activation command:
.\.venv\Scripts\Activate.ps1

# deactivate command:
deactivate



#  ---------
#    VITE
#  ---------

# interlize template command:
npm create vite@latest
# then select vanila, javascript, add Vite DevTools, install with npm and start now

# to run vite go to the folder vite located then run there
# run vite command:
npm run dev



#  ----------
#    FLASK
#  ----------

# install command:
py -m pip install flask

# to run run in python