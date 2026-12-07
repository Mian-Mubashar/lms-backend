const DOMAIN_BANKS = [
  {
    keywords: ['react', 'jsx', 'hook', 'hooks', 'frontend', 'component', 'virtual dom'],
    questions: [
      {
        question: 'Which React hook is used to manage local component state in a functional component?',
        options: ['useState', 'useEffect', 'useRef', 'useMemo'],
        correctAnswer: 'useState'
      },
      {
        question: 'Why does React require a unique "key" prop when rendering lists of elements?',
        options: [
          'To help React efficiently identify which items changed, were added, or were removed',
          'To automatically encrypt component props in the browser',
          'To convert functional components into class components',
          'To bypass the Virtual DOM during state updates'
        ],
        correctAnswer: 'To help React efficiently identify which items changed, were added, or were removed'
      },
      {
        question: 'When does a useEffect hook with an empty dependency array ([]) execute?',
        options: [
          'Once after the initial component mount',
          'Before every single DOM paint',
          'Only when the user clicks a submit button',
          'Whenever any parent component state updates'
        ],
        correctAnswer: 'Once after the initial component mount'
      },
      {
        question: 'What is the main difference between props and state in React?',
        options: [
          'Props are passed down from a parent and are read-only, while state is managed internally by the component',
          'State can only hold numbers, while props can only hold strings',
          'Props trigger database writes, while state only changes CSS styles',
          'State is shared across all websites, while props exist only in Node.js'
        ],
        correctAnswer: 'Props are passed down from a parent and are read-only, while state is managed internally by the component'
      }
    ]
  },
  {
    keywords: ['node', 'nodejs', 'node.js', 'express', 'backend', 'middleware', 'server'],
    questions: [
      {
        question: 'What architectural feature allows Node.js to handle many concurrent I/O requests efficiently on a single thread?',
        options: [
          'The non-blocking event loop',
          'Synchronous blocking file locks',
          'Static HTML compilation at boot time',
          'Automatic browser DOM rendering'
        ],
        correctAnswer: 'The non-blocking event loop'
      },
      {
        question: 'In Express.js middleware, what is the purpose of calling the next() function?',
        options: [
          'To pass control to the next middleware or route handler in the pipeline',
          'To immediately restart the Node.js server process',
          'To close the MongoDB database connection pool',
          'To clear all HTTP cookies from the client browser'
        ],
        correctAnswer: 'To pass control to the next middleware or route handler in the pipeline'
      },
      {
        question: 'Which Express middleware parses incoming JSON request bodies into req.body?',
        options: ['express.json()', 'express.static()', 'express.Router()', 'express.cookieParser()'],
        correctAnswer: 'express.json()'
      },
      {
        question: 'Where should sensitive backend credentials such as API keys and database URIs be stored?',
        options: [
          'In environment variables (.env) outside version control',
          'Hardcoded inside frontend React components',
          'Inside public CSS stylesheets',
          'In browser localStorage for every visitor'
        ],
        correctAnswer: 'In environment variables (.env) outside version control'
      }
    ]
  },
  {
    keywords: ['api', 'apis', 'rest', 'restful', 'http', 'endpoint', 'cors'],
    questions: [
      {
        question: 'Which HTTP status code indicates that a new resource was successfully created by a POST request?',
        options: ['201 Created', '301 Moved Permanently', '403 Forbidden', '503 Service Unavailable'],
        correctAnswer: '201 Created'
      },
      {
        question: 'In a RESTful API, which HTTP method is conventionally used to partially or fully update an existing resource?',
        options: ['PUT / PATCH', 'GET', 'HEAD', 'OPTIONS'],
        correctAnswer: 'PUT / PATCH'
      },
      {
        question: 'What does it mean for a REST API to be stateless?',
        options: [
          'Each client request contains all information needed to process it without relying on server session memory',
          'The API cannot interact with any persistent database',
          'Only GET requests are permitted by the server',
          'Responses are always returned as plain text instead of JSON'
        ],
        correctAnswer: 'Each client request contains all information needed to process it without relying on server session memory'
      },
      {
        question: 'Why do web APIs configure CORS (Cross-Origin Resource Sharing) headers?',
        options: [
          'To control which frontend origins are permitted to make browser requests to the backend API',
          'To compress SQL tables before indexing',
          'To convert PNG images into PDF documents',
          'To disable HTTPS encryption on local networks'
        ],
        correctAnswer: 'To control which frontend origins are permitted to make browser requests to the backend API'
      }
    ]
  },
  {
    keywords: ['database', 'databases', 'dbms', 'sql', 'mongodb', 'mongo', 'nosql', 'mongoose', 'normalization'],
    questions: [
      {
        question: 'Why are indexes created on frequently queried database fields such as email or userId?',
        options: [
          'To dramatically speed up read queries without scanning every document or row',
          'To automatically encrypt user passwords with bcrypt',
          'To double the storage size of image attachments',
          'To prevent HTTP POST requests from reaching the server'
        ],
        correctAnswer: 'To dramatically speed up read queries without scanning every document or row'
      },
      {
        question: 'How does MongoDB store records compared to traditional relational databases?',
        options: [
          'As flexible JSON-like BSON documents inside collections',
          'As fixed-width binary punch cards in flat text files',
          'As CSS key-value rules inside the browser cache',
          'As compiled Java bytecode classes'
        ],
        correctAnswer: 'As flexible JSON-like BSON documents inside collections'
      },
      {
        question: 'What is the primary goal of database normalization (1NF, 2NF, 3NF)?',
        options: [
          'To reduce data redundancy and prevent update, insertion, and deletion anomalies',
          'To remove all primary keys from relational tables',
          'To convert all numeric fields into unstructured text blobs',
          'To disable foreign key constraints across tables'
        ],
        correctAnswer: 'To reduce data redundancy and prevent update, insertion, and deletion anomalies'
      },
      {
        question: 'In Mongoose ODM, what does calling .populate("instructorId") on a query do?',
        options: [
          'Replaces the stored ObjectId reference with the matching document fields from the referenced collection',
          'Deletes duplicate records from the database automatically',
          'Converts the entire collection into a downloadable PDF file',
          'Generates random test records in production'
        ],
        correctAnswer: 'Replaces the stored ObjectId reference with the matching document fields from the referenced collection'
      }
    ]
  },
  {
    keywords: ['auth', 'authentication', 'authorization', 'jwt', 'security', 'bcrypt', 'login', 'rbac'],
    questions: [
      {
        question: 'Why should passwords be hashed with a salted algorithm like bcrypt before storing them in a database?',
        options: [
          'Because hashing is one-way and salts protect against rainbow table and brute-force attacks',
          'So administrators can read user passwords in plain text',
          'To make password strings shorter than 4 characters',
          'To allow users to log in without entering a password'
        ],
        correctAnswer: 'Because hashing is one-way and salts protect against rainbow table and brute-force attacks'
      },
      {
        question: 'What are the three Base64Url-encoded parts of a standard JSON Web Token (JWT)?',
        options: [
          'Header, Payload, and Signature',
          'Username, Password, and Salt',
          'Domain, Port, and Protocol',
          'Model, View, and Controller'
        ],
        correctAnswer: 'Header, Payload, and Signature'
      },
      {
        question: 'What is the difference between HTTP 401 Unauthorized and HTTP 403 Forbidden?',
        options: [
          '401 means missing or invalid authentication, while 403 means authenticated but lacking permission',
          '401 means server crash, while 403 means route not found',
          '401 applies only to images, while 403 applies only to videos',
          'Both status codes indicate a successful database insert'
        ],
        correctAnswer: '401 means missing or invalid authentication, while 403 means authenticated but lacking permission'
      },
      {
        question: 'What does Role-Based Access Control (RBAC) enforce in an application?',
        options: [
          'Permissions to access routes and actions are granted based on the user’s assigned role (e.g. student, teacher, admin)',
          'All registered users share identical administrative privileges',
          'Passwords expire automatically every 5 seconds',
          'Only GET requests require a valid JWT token'
        ],
        correctAnswer: 'Permissions to access routes and actions are granted based on the user’s assigned role (e.g. student, teacher, admin)'
      }
    ]
  },
  {
    keywords: ['full stack', 'fullstack', 'web', 'mern', 'mvc', 'javascript', 'typescript'],
    questions: [
      {
        question: 'In a decoupled full-stack web architecture, how do the React frontend and Express backend communicate?',
        options: [
          'Over HTTP/HTTPS using JSON REST API endpoints secured with tokens',
          'By directly sharing local RAM pointers across the internet',
          'By compiling SQL queries directly inside HTML tags',
          'Via FTP file transfers on every button click'
        ],
        correctAnswer: 'Over HTTP/HTTPS using JSON REST API endpoints secured with tokens'
      },
      {
        question: 'Which layer in an MVC architecture is responsible for data structure, validation, and database persistence?',
        options: ['Model', 'View', 'Controller', 'Stylesheet'],
        correctAnswer: 'Model'
      }
    ]
  },
  {
    keywords: ['data structure', 'algorithm', 'sorting', 'bubble', 'selection', 'binary', 'stack', 'queue', 'tree'],
    questions: [
      {
        question: 'What is the average and worst-case time complexity of Bubble Sort on an array of n elements?',
        options: ['O(n²)', 'O(log n)', 'O(1)', 'O(n log n)'],
        correctAnswer: 'O(n²)'
      },
      {
        question: 'Which linear data structure follows the Last-In, First-Out (LIFO) principle?',
        options: ['Stack', 'Queue', 'Linked Hash Map', 'Binary Search Tree'],
        correctAnswer: 'Stack'
      },
      {
        question: 'What prerequisite must an array satisfy before Binary Search can be applied reliably?',
        options: [
          'The array elements must be sorted',
          'All elements must be negative integers',
          'The array length must be a prime number',
          'Elements must be stored in reverse insertion order'
        ],
        correctAnswer: 'The array elements must be sorted'
      },
      {
        question: 'How does Selection Sort select the next element to place in sorted position?',
        options: [
          'It scans the unsorted portion to find the minimum (or maximum) element and swaps it into place',
          'It splits the array recursively at random pivot indices',
          'It inserts elements into a balanced binary heap first',
          'It hashes every element into constant-time buckets'
        ],
        correctAnswer: 'It scans the unsorted portion to find the minimum (or maximum) element and swaps it into place'
      }
    ]
  },
  {
    keywords: ['oop', 'java', 'python', 'class', 'inheritance', 'polymorphism', 'encapsulation'],
    questions: [
      {
        question: 'Which Object-Oriented Programming principle bundles data and methods together while restricting direct external access?',
        options: ['Encapsulation', 'Recursion', 'Serialization', 'Concurrency'],
        correctAnswer: 'Encapsulation'
      },
      {
        question: 'What does runtime polymorphism (method overriding) allow in an inheritance hierarchy?',
        options: [
          'A subclass provides a specific implementation of a method already defined in its superclass',
          'Multiple unrelated classes share identical static memory addresses',
          'Variables bypass type checking during compilation',
          'Constructors are skipped when instantiating objects'
        ],
        correctAnswer: 'A subclass provides a specific implementation of a method already defined in its superclass'
      }
    ]
  },
  {
    keywords: ['chemistry', 'acid', 'atom', 'molecule', 'reaction', 'periodic', 'bond'],
    questions: [
      {
        question: 'What determines the atomic number and identity of a chemical element?',
        options: [
          'The number of protons in its nucleus',
          'The total number of neutrons in the outer shell',
          'Its physical density at room temperature',
          'The number of covalent bonds it forms with oxygen'
        ],
        correctAnswer: 'The number of protons in its nucleus'
      },
      {
        question: 'How is a covalent chemical bond formed between two non-metal atoms?',
        options: [
          'By sharing one or more pairs of valence electrons',
          'By completely transferring protons between nuclei',
          'By magnetic attraction between uncharged neutrons',
          'By heating the mixture above its boiling point'
        ],
        correctAnswer: 'By sharing one or more pairs of valence electrons'
      },
      {
        question: 'On the standard pH scale at 25°C, a solution with a pH of 3 is classified as:',
        options: ['Acidic', 'Neutral', 'Strongly basic', 'Inert'],
        correctAnswer: 'Acidic'
      }
    ]
  },
  {
    keywords: ['physics', 'newton', 'force', 'energy', 'velocity', 'ohm', 'circuit', 'thermodynamics'],
    questions: [
      {
        question: 'According to Newton’s Second Law of Motion, how are net force (F), mass (m), and acceleration (a) related?',
        options: ['F = m × a', 'F = m / a', 'F = a / m', 'F = m + a²'],
        correctAnswer: 'F = m × a'
      },
      {
        question: 'What does the Law of Conservation of Energy state?',
        options: [
          'Energy cannot be created or destroyed, only transformed from one form to another',
          'Total mechanical energy always increases inside closed systems',
          'Kinetic energy is independent of an object’s velocity',
          'Potential energy exists only in electrical circuits'
        ],
        correctAnswer: 'Energy cannot be created or destroyed, only transformed from one form to another'
      },
      {
        question: 'In an electrical circuit, what does Ohm’s Law (V = I × R) state?',
        options: [
          'Voltage across a conductor is directly proportional to current and resistance',
          'Current increases when resistance increases at constant voltage',
          'Power equals voltage divided by resistance squared',
          'Resistance is zero in all metallic conductors at room temperature'
        ],
        correctAnswer: 'Voltage across a conductor is directly proportional to current and resistance'
      }
    ]
  },
  {
    keywords: ['ai', 'machine learning', 'rag', 'llm', 'vector', 'embedding', 'neural', 'pinecone'],
    questions: [
      {
        question: 'What problem does Retrieval-Augmented Generation (RAG) primarily solve in Large Language Models?',
        options: [
          'It grounds responses in retrieved verified documents to reduce hallucinations',
          'It removes the need for tokenization during inference',
          'It converts relational SQL databases into static HTML files',
          'It forces all model outputs to be binary true/false flags'
        ],
        correctAnswer: 'It grounds responses in retrieved verified documents to reduce hallucinations'
      },
      {
        question: 'Which mathematical metric is most commonly used in vector databases like Pinecone to compare text embeddings?',
        options: ['Cosine Similarity', 'Bubble Sort', 'Modulo Arithmetic', 'CRC32 Checksum'],
        correctAnswer: 'Cosine Similarity'
      }
    ]
  }
];

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function extractSubtopics(topic) {
  const cleaned = String(topic || '')
    .replace(/\b(introduction to|basics of|fundamentals of|overview of|with|using)\b/gi, ',')
    .split(/[,;&+/]+|\band\b/i)
    .map((part) => part.trim())
    .filter((part) => part.length >= 2);

  return cleaned.length > 0 ? cleaned : [String(topic || 'the subject').trim()];
}

function buildSynthesizedQuestion(subtopic, fullTopic, index, difficulty, questionType) {
  const focus = subtopic.length > 48 ? `${subtopic.slice(0, 45).trim()}...` : subtopic;
  const templates = [
    {
      question: `What is the primary purpose of ${focus} in ${fullTopic}?`,
      correct: `To provide structured, reliable implementation and maintainability for ${focus}`,
      distractors: [
        `To bypass input validation and error handling completely`,
        `To eliminate the need for testing or system verification`,
        `To duplicate data across unrelated modules unnecessarily`
      ]
    },
    {
      question: `Which practice is most effective when working with ${focus} at ${difficulty} level?`,
      correct: `Applying clear modular boundaries, validation rules, and documented edge cases`,
      distractors: [
        `Hardcoding sensitive configuration values directly in client scripts`,
        `Skipping automated checks whenever deadlines are tight`,
        `Coupling presentation logic tightly with raw storage operations`
      ]
    },
    {
      question: `What common issue occurs if ${focus} is poorly designed or misconfigured?`,
      correct: `Reduced reliability, unexpected runtime failures, and higher maintenance cost`,
      distractors: [
        `Instant performance improvement with zero resource usage`,
        `Automatic elimination of all network latency`,
        `Guaranteed compatibility across every legacy platform without testing`
      ]
    },
    {
      question: `How should a practitioner verify that ${focus} works correctly before deployment?`,
      correct: `By testing core workflows, boundary inputs, and failure recovery paths`,
      distractors: [
        `By assuming local execution guarantees production behavior without checks`,
        `By disabling logging and error reporting in production`,
        `By replacing all structured tests with manual guesses`
      ]
    },
    {
      question: `Which factor is most critical when scaling ${focus} for real-world usage?`,
      correct: `Predictable performance, clean error handling, and separation of concerns`,
      distractors: [
        `Storing uncompressed binary assets inside synchronous loops`,
        `Allowing unauthenticated requests to modify core records`,
        `Removing indexes and constraints from persistent storage`
      ]
    },
    {
      question: `When troubleshooting a defect related to ${focus}, what should be checked first?`,
      correct: `Input data validity, configuration settings, and recent state transitions`,
      distractors: [
        `Changing unrelated visual CSS styles blindly`,
        `Deleting production database records before inspecting logs`,
        `Ignoring reproducible error messages and stack traces`
      ]
    }
  ];

  const picked = templates[index % templates.length];

  if (questionType === 'true_false') {
    const isTrue = index % 2 === 0;
    return {
      question: isTrue
        ? `Applying structured validation and testing improves the reliability of ${focus}.`
        : `${focus} eliminates the need for error handling and input verification in production.`,
      questionType: 'true_false',
      options: [],
      correctAnswer: isTrue ? 'True' : 'False',
      points: 1
    };
  }

  if (questionType === 'short_answer') {
    return {
      question: `Briefly explain the role and best practices of ${focus} in ${fullTopic}.`,
      questionType: 'short_answer',
      options: [],
      correctAnswer: picked.correct,
      points: 1
    };
  }

  const options = shuffleArray([picked.correct, ...picked.distractors]);
  return {
    question: picked.question,
    questionType: 'multiple_choice',
    options,
    correctAnswer: picked.correct,
    points: 1
  };
}

function buildSmartQuizQuestions({
  topic,
  difficulty = 'medium',
  count = 5,
  questionType = 'multiple_choice'
}) {
  const normalizedTopic = String(topic || 'Course Subject').trim();
  const normalizedCount = Math.min(Math.max(Number(count) || 5, 1), 10);
  const lowerTopic = normalizedTopic.toLowerCase();

  // Match all relevant domain banks in the order keywords appear or match
  const matchedBanks = DOMAIN_BANKS.filter((bank) =>
    bank.keywords.some((kw) => lowerTopic.includes(kw))
  );

  const selected = [];
  const usedQuestions = new Set();

  if (questionType === 'multiple_choice' && matchedBanks.length > 0) {
    // Interleave questions round-robin across matched domains for balanced coverage
    let round = 0;
    while (selected.length < normalizedCount) {
      let addedInRound = false;
      for (const bank of matchedBanks) {
        if (selected.length >= normalizedCount) break;
        const q = bank.questions[round];
        if (q && !usedQuestions.has(q.question.toLowerCase())) {
          usedQuestions.add(q.question.toLowerCase());
          selected.push({
            question: q.question,
            questionType: 'multiple_choice',
            options: shuffleArray(q.options),
            correctAnswer: q.correctAnswer,
            points: 1
          });
          addedInRound = true;
        }
      }
      if (!addedInRound) break;
      round += 1;
    }
  }

  const subtopics = extractSubtopics(normalizedTopic);
  let idx = 0;
  while (selected.length < normalizedCount && idx < 25) {
    const subtopic = subtopics[idx % subtopics.length];
    const generated = buildSynthesizedQuestion(
      subtopic,
      normalizedTopic,
      idx,
      difficulty,
      questionType
    );
    const key = generated.question.toLowerCase();
    if (!usedQuestions.has(key)) {
      usedQuestions.add(key);
      selected.push(generated);
    }
    idx += 1;
  }

  return selected.slice(0, normalizedCount);
}

module.exports = { buildSmartQuizQuestions };
