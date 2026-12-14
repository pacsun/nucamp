cd ".\Week 5\news-app\"   
npm init -y  
npm install --save-dev parcel

Open package.json and update the following:
- Add a description, such as "description": "A simple news website",
- Change this line:
    "main": "index.js",
to:
    "source": "index.html",
(make sure to change "main" to "source" and ".js" to ".html" and include the comma)

- In the scripts object, add the following line:
    "start": "parcel --open"

A few notes about Parcel and similar application bundlers:
Parcel is a modern web application bundler that offers a range of features, including handling environment variables.
It automatically takes care of bundling your assets, transforming code, and managing dependencies. 
Parcel can manage environment variables through .env files via an environment manager called Dotenv, which is automatically included when you install Parcel. When you define a variable inside a .env file, Parcel will process this file and make the variables available within your code via the process.env. 
However, storing API keys in front-end code, even with Parcel, is not a fully secure method in a production environment, and it's a workaround for educational purposes. 


In index.html,  Note: The type="module" attribute tells the browser to treat the linked JavaScript file as an ECMAScript module, which will enable Parcel to handle the environment variable.

Securing the API Key
API keys are essential for accessing various services, but if they fall into the wrong hands, they can lead to unauthorized access and potential security issues. Since you are working with client-side code in this course, here's an introduction to some basic practices to keep your API keys secure. These points were mentioned in the last chapter, but it's worth repeating:

Keep It Secret: Since this course is primarily focused on client-side development, it's essential to understand that embedding API keys directly in the code can expose them to anyone viewing the page's source code. In the full-stack bootcamp, you'll learn how to write the server-side code to handle keys, tokens, authentication, access rules, and other security concerns.
Don't Commit your Key to Repositories: If you're using a version control system like Git, don't commit files containing your keys. Be sure to use .gitignore to exclude sensitive files. You'll do this in step 4 before you initialize Git.
Use Environment Variables:  Storing your key in a variable is one layer of protection for your key, and is suitable for our purposes.  This method keeps the key out of your source code, reducing the risk of accidental exposure.
 
Git
We'll also add Git to this project, for practice excluding the API key. Using your terminal, and making sure you are still in your project folder, initialize Git into your project with the following command:

git init
This initializes a new Git repository in your project folder.

Create a new repository on GitHub.
Connect your local repository to the remote repository using the command provided on GitHub (or the platform you are using):

git remote add origin YOUR_REPOSITORY_URL
Stage your files to commit with git add .
Commit your changes to your local repository, then push to your remote repository.

NuCamp2026!Bellevue