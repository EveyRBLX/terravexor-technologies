export function pageBody(file,body,inner){
 if(file==='about.html')return inner('Technology. Working together.','Enterprise systems, connected infrastructure and practical expertise.',
 '<h2>A connected approach to business technology</h2><p>Terravexor Technologies brings business systems, server infrastructure and networking together under one consistent identity. Our focus is straightforward: technology that supports the way people work.</p><h2>From the desktop to the data center</h2><p>The Terravexor portfolio spans TerraStation desktops, TerraBook mobile systems, TerraServer infrastructure, TerraVault storage and TerraSwitch networking. Product information and technical resources are organized to help you understand the complete environment.</p><h2>Information that works for you</h2><p>Clear documentation, consistent configurations and a practical approach to support are central to the Terravexor experience. Our Support Center brings product briefs, technical articles and useful resources into one place.</p><h2>Explore Terravexor</h2><p>Discover our product portfolio, learn about enterprise solutions or contact us with a question.</p><p><a href="/products.html">Products</a> &nbsp; | &nbsp; <a href="/solutions.html">Enterprise Solutions</a> &nbsp; | &nbsp; <a href="/contact.html">Contact Us</a></p><div class="about-disclosure"><h2>About this project</h2><p>TVX_ABOUT_DISCLOSURE</p></div>',
 '<div class="panel"><h2>Company information</h2><ul class="link-list"><li><a href="/careers.html">Careers</a></li><li><a href="/contact.html">Contact Us</a></li><li><a href="/legal.html">Legal &amp; Credits</a></li><li><a href="/employee-portal.html">Employee Portal</a></li></ul></div>');
 if(file==='careers.html')return inner('Build knowledge. Make connections.','Explore the people and disciplines behind enterprise technology.',
 '<h2>Careers at Terravexor</h2><p>Our areas of work bring together systems administration, desktop support, network services and technical communication.</p><h2>Current opportunities</h2><p>There are no open positions listed at this time. Please do not send resumes or personal employment documents through the general contact form.</p><h2>Systems &amp; infrastructure</h2><p>Directory services, server operations, configuration management and recovery planning.</p><h2>Desktop &amp; workplace</h2><p>Business computing, office applications, user support and clear technical documentation.</p><h2>Network services</h2><p>Switching, connectivity, network records and practical troubleshooting.</p>');
 return body;
}
export function publicCopy(html){
 let s=html.replace('</head>','<link rel="icon" type="image/png" sizes="64x64" href="/images/terravexor_favicon.png"></head>').replace(/<div class="demo-bar">[\s\S]*?<\/div>/g,'')
 .replace(/<(div|p) class="notice">[\s\S]*?<\/\1>/g,'');
 const changes=[
 ['I understand this is a fictional-company demonstration and agree to this message being stored by the site owner through Netlify Forms.','I agree to this message being stored by the site owner through Netlify Forms.'],
 ['This working form sends a demonstration request to the website owner. It does not create a commercial support contract or connect to your Windows systems.','Describe the affected product, symptoms, recent changes and the checks you have already tried.'],
 ['A fictional corporate technology environment, created for education and demonstration.','Enterprise systems, connected infrastructure and practical technical resources.'],
 ['&copy; 2026 Terravexor Technologies. A fictional company and technology demonstration.','&copy; 2026 Terravexor Technologies. All rights reserved.'],
 ['a fictional enterprise IT demonstration','enterprise technology resources'],
 ['The public demonstration requires no sign-in and cannot access private systems.','This public Employee Services preview requires no sign-in and cannot access private systems.'],
 ['The public portal is a demonstration. Use only your separately configured private lab access for real administration.','Employee Services provides public resources. Internal systems require separately configured access.'],
 ['A public demonstration of the employee intranet experience.','Employee information and workplace resources.'],
 ['Explore the public intranet layout. Announcements, people and departments shown here are fictional.','Welcome to Employee Services. Browse workplace information, resources and the department directory.'],
 ['The Employee Portal on this website is a public interface demonstration.','The Employee Portal on this website is a read-only public preview.'],
 ['The Employee Portal is a public demonstration, does not authenticate anyone and does not collect Windows credentials.','The Employee Portal is a public preview, does not authenticate users and does not collect Windows credentials.'],
 ['The site owner can review your demonstration inquiry in the Terravexor project&rsquo;s Netlify Forms dashboard. A reply is not guaranteed, and this is not a commercial support ticket.','Your inquiry is available to the site owner in the Terravexor Forms dashboard. Thank you for getting in touch.'],
 ['Questions about the demonstration, a lab scenario or the website? Send a message to the site owner.','Questions about a product, technical resource or the website? Send us a message.'],
 ['Select products in the portfolio to compare the fictional reference specifications.','Select products in the portfolio to compare technical specifications.'],
 ['Fictional reference specifications','Technical specifications'],
 ['Fictional product reference comparison','Product comparison'],
 ['Terravexor demonstration documents','Terravexor documents'],
 ['Terravexor demonstration portfolio','Terravexor portfolio'],
 ['Demonstration archive','News archive'],
 ['From the Terravexor demonstration archive.','From the Terravexor news archive.'],
 ['Fictional archive item','Company news'],
 ['Demonstration IT operations team','IT operations'],
 ['Demonstration desktop support team','Desktop support'],
 ['Demonstration information team','Corporate information'],
 ['Guest demonstration','Public preview'],
 ['Open demonstration portal','Open Employee Services'],
 ['Public portal demonstration and internal access','Employee portal access'],
 ['demonstration guides, templates and a read-only utility','guides, templates and a read-only utility'],
 ['Available demonstration downloads','Available downloads'],
 ['Illustrative specifications and portfolio notes.','Product specifications and portfolio information.'],
 ['Discuss this lab concept','Contact product information'],
 ['fictional reference comparison','product comparison'],
 ['demonstration products','products'],
 ['Ask about this demonstration','Contact us'],
 ['a demonstration inquiry','an inquiry'],
 ['demonstration inquiry','inquiry'],
 ['Submit a demonstration support request','Submit a support request'],
 ['Open a demonstration support request','Open a support request'],
 ['Terravexor hardware is fictional. We do not distribute hardware drivers for them.','No Terravexor hardware driver packages are currently available in this library.'],
 ['A familiar browser exercise','A legacy browser exercise']
 ];
 for(const [from,to] of changes)s=s.split(from).join(to);
 s=s.replace(/<h2>Fictional company<\/h2>/g,'').replace(/<h2>Fictional content<\/h2>/g,'');
 s=s.replace(/<p\b[^>]*>[\s\S]*?<\/p>/g,p=>/\bfictional\b/i.test(p)?'':p);
 s=s.replace(/\bfictional reference\b/gi,'technical').replace(/\bfictional\b/gi,'reference');
 s=s.replace(/\b(?:a |an )?illustrative preview\b/gi,'product preview').replace(/ concept\b/g,'').replace(/ concept\b/gi,'');
 s=s.replace(/Demonstration /g,'').replace(/demonstration /g,'').replace(/demonstration/g,'reference environment');
 s=s.replace(/Careers reference environment/g,'Careers inquiry').replace('<h2>Copyright</h2>','<h2>Copyright</h2><p>&copy; 2026 Terravexor Technologies. All rights reserved.</p>');
 s=s.replace(/TVX_ABOUT_DISCLOSURE/g,'Terravexor Technologies is a fictional enterprise technology company and an educational technology demonstration. Products, specifications, services, news and corporate identities are part of the fictional environment. This project is not an operating manufacturer, employer or commercial IT provider.');
 return s;
}
