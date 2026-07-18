const docsMap = {
  html: [
    { title: "MDN HTML Guide", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" }
  ],
  css: [
    { title: "MDN CSS Guide", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" }
  ],
  "html/css": [
    { title: "MDN HTML Guide", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
    { title: "MDN CSS Guide", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" }
  ],
  javascript: [
    { title: "MDN JavaScript Guide", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" }
  ],
  typescript: [
    { title: "TypeScript Docs", url: "https://www.typescriptlang.org/docs/" }
  ],
  react: [
    { title: "React Documentation", url: "https://react.dev/learn" }
  ],
  "node.js": [
    { title: "Node.js Documentation", url: "https://nodejs.org/en/learn" }
  ],
  nodejs: [
    { title: "Node.js Documentation", url: "https://nodejs.org/en/learn" }
  ],
  express: [
    { title: "Express Documentation", url: "https://expressjs.com/" }
  ],
  mongodb: [
    { title: "MongoDB Manual", url: "https://www.mongodb.com/docs/manual/" }
  ],
  sql: [
    { title: "SQL Tutorial", url: "https://www.w3schools.com/sql/" }
  ],
  postgresql: [
    { title: "PostgreSQL Documentation", url: "https://www.postgresql.org/docs/" }
  ],
  python: [
    { title: "Python Documentation", url: "https://docs.python.org/3/" }
  ],
  java: [
    { title: "Java Documentation", url: "https://docs.oracle.com/en/java/" }
  ],
  docker: [
    { title: "Docker Documentation", url: "https://docs.docker.com/" }
  ],
  kubernetes: [
    { title: "Kubernetes Documentation", url: "https://kubernetes.io/docs/home/" }
  ],
  "aws/gcp": [
    { title: "AWS Documentation", url: "https://docs.aws.amazon.com/" },
    { title: "Google Cloud Documentation", url: "https://cloud.google.com/docs" }
  ],
  "azure/aws/gcp": [
    { title: "Azure Documentation", url: "https://learn.microsoft.com/en-us/azure/" },
    { title: "AWS Documentation", url: "https://docs.aws.amazon.com/" },
    { title: "Google Cloud Documentation", url: "https://cloud.google.com/docs" }
  ],
  "react native": [
    { title: "React Native Documentation", url: "https://reactnative.dev/docs/getting-started" }
  ],
  firebase: [
    { title: "Firebase Documentation", url: "https://firebase.google.com/docs" }
  ],
  tensorflow: [
    { title: "TensorFlow Documentation", url: "https://www.tensorflow.org/learn" }
  ],
  pytorch: [
    { title: "PyTorch Tutorials", url: "https://pytorch.org/tutorials/" }
  ],
  "scikit-learn": [
    { title: "Scikit-learn Documentation", url: "https://scikit-learn.org/stable/user_guide.html" }
  ],
  "pandas/numpy": [
    { title: "Pandas Documentation", url: "https://pandas.pydata.org/docs/" },
    { title: "NumPy Documentation", url: "https://numpy.org/doc/" }
  ],
  "c/c++": [
    { title: "C++ Reference", url: "https://en.cppreference.com/w/" }
  ],
  "c language": [
    { title: "C Reference", url: "https://en.cppreference.com/w/c" }
  ],
  solidity: [
    { title: "Solidity Documentation", url: "https://docs.soliditylang.org/" }
  ],
  rust: [
    { title: "Rust Book", url: "https://doc.rust-lang.org/book/" }
  ]
};

export const getDocsLinks = (skillName = "") => {
  const normalized = skillName.trim().toLowerCase();
  if (docsMap[normalized]) return docsMap[normalized];

  const matchedKey = Object.keys(docsMap).find((key) => normalized.includes(key) || key.includes(normalized));
  if (matchedKey) return docsMap[matchedKey];

  const query = encodeURIComponent(`${skillName} official documentation`);
  return [{ title: `${skillName} Documentation`, url: `https://www.google.com/search?q=${query}` }];
};

export const getPrimaryDocLink = (skillName = "") => getDocsLinks(skillName)[0]?.url || "https://developer.mozilla.org/";
