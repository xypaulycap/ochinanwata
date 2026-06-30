const fs = require('fs');

const filePaths = [
  'c:\\Users\\HP\\Desktop\\Eze\\ochinanwata\\contact.html',
  'c:\\Users\\HP\\Desktop\\Eze\\ochinanwata\\quote.html'
];

filePaths.forEach(path => {
  let content = fs.readFileSync(path, 'utf8');
  
  // Replace the mock form tag with a real Formspree tag and an ID so we can intercept it
  content = content.replace(
    /<form onsubmit="event.preventDefault\(\); alert\('RFQ Submitted Successfully!'\);">/g,
    '<form id="formspreeContact" action="https://formspree.io/f/mlgywlrv" method="POST" enctype="multipart/form-data">'
  );

  // Add name attributes
  content = content.replace(/id="fullName"/g, 'id="fullName" name="fullName"');
  content = content.replace(/id="companyName"/g, 'id="companyName" name="companyName"');
  content = content.replace(/id="email"/g, 'id="email" name="email"');
  content = content.replace(/id="phone"/g, 'id="phone" name="phone"');
  content = content.replace(/id="department"/g, 'id="department" name="department"');
  content = content.replace(/id="message"/g, 'id="message" name="message"');
  content = content.replace(/id="fileInput"/g, 'id="fileInput" name="attachment"');

  fs.writeFileSync(path, content);
});

console.log('Updated HTML files for Formspree');
