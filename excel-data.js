// excel-data.js
// Excellent Institute - Ultimate MS Excel Masterclass Syllabus

const excelBookData = [
    {
        id: "chapter1",
        title: "Chapter 1: The Absolute Basics",
        topics: [
            {
                heading: "Finding and Opening MS Excel",
                text: "Look for a dark green icon with a white letter 'X' on your computer screen. This is Microsoft Excel. Double-click it, and click on 'Blank Workbook'. Think of a 'Workbook' as a fresh, empty notebook ready for your math and lists.",
                shortcut: "Win Key, type 'Excel', press Enter",
                imgSrc: "images/ex-01-open.jpg"
            },
            {
                heading: "What is MS Excel?",
                text: "Imagine a giant graph paper that is also a super-fast calculator. It is filled with thousands of tiny boxes called 'Cells'. We use Excel to create school mark sheets, track pocket money, and organize big lists of names easily.",
                shortcut: "Ctrl + N (To open a new empty notebook anytime)",
                imgSrc: "images/ex-02-intro.jpg"
            },
            {
                heading: "Rows, Columns, and Cells",
                text: "The page looks like a giant grid. The lines going up and down are 'Columns' (named A, B, C). The lines going left to right are 'Rows' (named 1, 2, 3). Where a letter and number meet is a 'Cell'. For example, the very first box at the top left is Cell A1.",
                shortcut: "Arrow Keys (To move your selector between boxes)",
                imgSrc: "images/ex-03-grid.jpg"
            },
            {
                heading: "How to Save Your Work",
                text: "If the computer turns off, you will lose your hard work! Click 'File' at the top left, then 'Save As'. Choose a folder and give it a simple name like '8th Class List'. Make a habit of saving your work every 10 minutes.",
                shortcut: "Ctrl + S",
                imgSrc: "images/ex-04-save.jpg"
            }
        ]
    },
    {
        id: "chapter2",
        title: "Chapter 2: Typing & Moving Data",
        topics: [
            {
                heading: "Typing inside Boxes (Cells)",
                text: "Click on any box (like A1) and start typing your name. Press 'Enter' when you are done. If you make a spelling mistake, do NOT just click and type again—it will erase the whole box! Instead, 'double-click' the box to fix just the wrong letter.",
                shortcut: "F2 (To jump inside a box to fix a spelling mistake)",
                imgSrc: "images/ex-05-typing.jpg"
            },
            {
                heading: "Cut, Copy, and Paste",
                text: "If you need to type the word 'Present' for 50 students, do not type it 50 times! Click the box with 'Present' and Copy it (it will get a marching dashed line around it). Highlight 50 empty boxes and Paste it. It saves hours of typing.",
                shortcut: "Ctrl + C (Copy), Ctrl + V (Paste), Ctrl + X (Cut)",
                imgSrc: "images/ex-06-copy.jpg"
            },
            {
                heading: "Undo and Redo (The Time Machine)",
                text: "If you accidentally press delete and wipe out your whole homework, do not cry! Just use the Undo button. It acts like a time machine to reverse your mistake, bringing everything back exactly how it was.",
                shortcut: "Ctrl + Z (Undo), Ctrl + Y (Redo)",
                imgSrc: "images/ex-07-undo.jpg"
            },
            {
                heading: "Autofill Magic (The Green Square)",
                text: "This is Excel's best magic trick. If you type 'Monday' in a box, click it, and look at the bottom right corner. You will see a tiny green dot. Click and pull that dot downwards. Excel will magically guess the pattern and type Tuesday, Wednesday, Thursday for you!",
                shortcut: "Ctrl + D (To instantly copy what is in the box above)",
                imgSrc: "images/ex-08-autofill.jpg"
            }
        ]
    },
    {
        id: "chapter3",
        title: "Chapter 3: Making it Look Beautiful",
        topics: [
            {
                heading: "Bold, Italic, and Colors",
                text: "You should make your main headings (like Name, Roll No, Marks) stand out. Highlight the top boxes, and use the Home tab to make the words Bold (thicker), change the word color, and use the 'Paint Bucket' to color the background of the box.",
                shortcut: "Ctrl + B (Bold), Ctrl + I (Italic), Ctrl + U (Underline)",
                imgSrc: "images/ex-09-fonts.jpg"
            },
            {
                heading: "Drawing Real Borders",
                text: "When you print an Excel sheet, the light grey grid lines you see on the screen usually do NOT print! To draw real dark lines around your boxes, highlight them, click the 'Borders' button (it looks like a 4-square window) in the Home tab, and choose 'All Borders'.",
                shortcut: "Alt + H, B, A (Draws dark borders around highlighted boxes)",
                imgSrc: "images/ex-10-borders.jpg"
            },
            {
                heading: "Merging (Melting) Cells Together",
                text: "If you have a big title (like 'Excellent Institute Routine'), it needs to sit in the middle of the top row. Highlight 5 or 6 small boxes across the top, and click 'Merge & Center' in the Home tab. It melts all those small boxes into one giant title box!",
                shortcut: "Alt + H, M, C (Merge and Center)",
                imgSrc: "images/ex-11-merge.jpg"
            },
            {
                heading: "Money and Number Styles",
                text: "If you type '500', the computer doesn't know if it's 500 apples or 500 rupees. Click the box, go to the Home tab, and change the drop-down menu from 'General' to 'Currency'. Excel will magically add the ₹ or $ symbol and perfectly align the numbers.",
                shortcut: "Ctrl + Shift + $ (Changes plain numbers to Money)",
                imgSrc: "images/ex-12-money.jpg"
            }
        ]
    },
    {
        id: "chapter4",
        title: "Chapter 4: Basic Math & Formulas",
        topics: [
            {
                heading: "The Golden Rule (The Equals Sign)",
                text: "Excel is a calculator, but you must wake it up first! If you type 5+5, nothing happens. But if you type the Equals sign first (=5+5) and press Enter, Excel instantly shows the answer 10!",
                shortcut: "Type = to tell Excel you are about to do Math",
                imgSrc: "images/ex-13-equals.jpg"
            },
            {
                heading: "Adding and Subtracting Boxes",
                text: "In Excel, we do not add numbers; we add the boxes! If box A1 has 50, and box B1 has 20, go to an empty box and type =A1+B1. It shows 70. The best part? If you change box A1 to 100 later, the answer magically updates to 120 all by itself!",
                shortcut: "Double-click the answer box to see the colorful formula",
                imgSrc: "images/ex-14-math.jpg"
            },
            {
                heading: "AutoSum (The Lightning Calculator)",
                text: "If you have a shopping list with 20 items, do not add them one by one. Highlight all the prices, plus one empty box at the very bottom. Go to the Home tab and click 'AutoSum' (it looks like a weird 'E'). The total sum appears instantly in the empty box!",
                shortcut: "Alt + = (Instantly calculates the total of a whole list)",
                imgSrc: "images/ex-15-autosum.jpg"
            },
            {
                heading: "AVERAGE, MIN, and MAX",
                text: "Excel has smart math words built in. Type =AVERAGE(A1:A5) to find the average marks of a student. Type =MAX(A1:A5) to instantly find the highest score in the class, or =MIN to find the lowest score.",
                shortcut: "Shift + F3 (Opens a helper menu to find math words)",
                imgSrc: "images/ex-16-average.jpg"
            }
        ]
    },
    {
        id: "chapter5",
        title: "Chapter 5: Managing the Grid",
        topics: [
            {
                heading: "Making Columns Wider",
                text: "Sometimes you type a long name, and it spills out of the box or hides behind the next box. Look at the top where the letters are (A, B, C). Put your mouse exactly on the line between A and B, and double-click. The box will automatically stretch to fit perfectly.",
                shortcut: "Alt + H, O, I (Auto-stretches the column to the perfect size)",
                imgSrc: "images/ex-17-width.jpg"
            },
            {
                heading: "Inserting New Rows",
                text: "If you forgot to add a new student in the middle of your alphabetical list, don't erase anything! Right-click the row number on the left side (like the number 5) and click 'Insert'. It gently pushes everyone down and gives you a brand new empty row.",
                shortcut: "Ctrl + Shift + + (Add a Row), Ctrl + - (Delete a Row)",
                imgSrc: "images/ex-18-insert-row.jpg"
            },
            {
                heading: "Freezing Panes (Locking the Headings)",
                text: "If you have a huge list of 500 students, when you scroll down, your top headings (Name, Class, Marks) disappear! Go to the 'View' tab and click 'Freeze Panes', then 'Freeze Top Row'. Now, as you scroll down, the headings stay glued to the top of your screen.",
                shortcut: "Alt + W, F, F (Locks the screen exactly where you want)",
                imgSrc: "images/ex-19-freeze.jpg"
            },
            {
                heading: "Working with Multiple Sheets (Pages)",
                text: "One Excel file can hold many pages, called 'Sheets'. Look at the very bottom left corner. You will see 'Sheet1'. Click the little '+' button next to it to create a second page. You can double-click the name to rename them to '8th Class', '9th Class', etc.",
                shortcut: "Shift + F11 (Instantly adds a new blank page)",
                imgSrc: "images/ex-20-sheets.jpg"
            }
        ]
    },
    {
        id: "chapter6",
        title: "Chapter 6: Organizing Big Lists",
        topics: [
            {
                heading: "Sorting (A to Z)",
                text: "If your student names are all mixed up, fix it easily. Highlight your whole list, go to the 'Data' tab, and click 'Sort'. Choose the 'Name' column and tell it to sort from A to Z. Excel will perfectly arrange everyone in alphabetical order without mixing up their marks.",
                shortcut: "Alt + A, S, A (Sorts A to Z instantly)",
                imgSrc: "images/ex-21-sort.jpg"
            },
            {
                heading: "Filtering (The Magic Strainer)",
                text: "Imagine you have 1,000 students, but you only want to see the 8th Class. Highlight your top headings, go to 'Data', and click 'Filter'. Little arrows appear. Click the arrow above 'Class', uncheck everything except '8th', and watch the massive list shrink to show exactly what you need!",
                shortcut: "Ctrl + Shift + L (Turns the Filter arrows on and off)",
                imgSrc: "images/ex-22-filter.jpg"
            },
            {
                heading: "Find and Replace",
                text: "If you spelled a city name wrong 50 times in a huge list, do not fix them one by one. Tell Excel to find the wrong word, and tell it the correct spelling. Click 'Replace All', and it fixes the entire workbook in one second.",
                shortcut: "Ctrl + H (Opens the Find and Replace menu)",
                imgSrc: "images/ex-23-find.jpg"
            }
        ]
    },
    {
        id: "chapter7",
        title: "Chapter 7: Data Cleanup Tricks",
        topics: [
            {
                heading: "Removing Duplicates",
                text: "If someone accidentally entered the exact same student twice in a massive list, you don't have to hunt for it with your eyes. Highlight the list, go to the 'Data' tab, and click 'Remove Duplicates'. Excel finds the identical twins and deletes the extra one safely.",
                shortcut: "Alt + A, M (Opens the remove duplicates window)",
                imgSrc: "images/ex-24-duplicates.jpg"
            },
            {
                heading: "Drop-Down Lists (Data Validation)",
                text: "To stop people from spelling things wrong, force them to choose from a list! Click a box, go to the 'Data' tab, and click 'Data Validation'. Change 'Any Value' to 'List'. Type 'Pass, Fail'. Now, that box has a clickable drop-down menu with only those two choices!",
                shortcut: "Alt + A, V, V (Opens the Data Validation menu)",
                imgSrc: "images/ex-25-dropdown.jpg"
            },
            {
                heading: "Splitting Words (Text to Columns)",
                text: "If someone typed 'Rahul Sharma' in one box, but you want 'Rahul' in box A and 'Sharma' in box B, you can split them! Highlight the names, go to 'Data' > 'Text to Columns', choose 'Delimited', and check 'Space'. Excel slices the words at the space perfectly.",
                shortcut: "Alt + A, E (Opens the Text to Columns wizard)",
                imgSrc: "images/ex-26-split.jpg"
            },
            {
                heading: "Flash Fill (The AI Typist)",
                text: "Flash Fill is an incredibly smart robot. If column A has first names, and column B has last names, manually type the full name in column C just once. Press 'Enter', then press the shortcut. Excel watches your pattern and types the rest of the 100 names automatically!",
                shortcut: "Ctrl + E (Triggers the Flash Fill robot)",
                imgSrc: "images/ex-27-flashfill.jpg"
            }
        ]
    },
    {
        id: "chapter8",
        title: "Chapter 8: Drawing Charts (Graphs)",
        topics: [
            {
                heading: "Creating a Bar Graph",
                text: "To easily see who got the highest marks, highlight the student names and their scores. Go to the 'Insert' tab and click the 'Column Chart' icon. It draws tall towers for high marks and short towers for low marks, making it very easy to understand.",
                shortcut: "Alt + F1 (Instantly creates a Bar Chart on your page)",
                imgSrc: "images/ex-28-barchart.jpg"
            },
            {
                heading: "Creating a Pie Chart",
                text: "A pie chart is perfect for showing fractions (like how many boys vs girls are in a class). Highlight the labels and the numbers. Go to 'Insert' and click 'Pie Chart'. It creates a beautiful circle sliced up like a pizza.",
                shortcut: "Alt + N, Q (Opens the Pie chart menu)",
                imgSrc: "images/ex-29-piechart.jpg"
            }
        ]
    },
    {
        id: "chapter9",
        title: "Chapter 9: Smart Colors (Conditional Formatting)",
        topics: [
            {
                heading: "Coloring Pass or Fail Automatically",
                text: "You can teach Excel to color boxes by itself! Highlight a list of exam scores. Go to 'Conditional Formatting' > 'Highlight Cells Rules' > 'Less Than'. Type 30, and choose 'Red'. Instantly, every student who failed turns bright red so teachers can see them easily.",
                shortcut: "Alt + H, L, H (Opens Highlight Rules)",
                imgSrc: "images/ex-30-highlight.jpg"
            },
            {
                heading: "Adding Data Bars",
                text: "Highlight your numbers, go to 'Conditional Formatting', and click 'Data Bars'. Excel will paint tiny blue loading bars right inside the boxes. A big number gets a full bar, and a small number gets a tiny bar.",
                shortcut: "Alt + H, L, D (Opens Data Bars menu)",
                imgSrc: "images/ex-31-databars.jpg"
            }
        ]
    },
    {
        id: "chapter10",
        title: "Chapter 10: Logic & Counting Math",
        topics: [
            {
                heading: "The Magic 'IF' Rule",
                text: "The 'IF' formula lets Excel make smart choices. Type =IF(A1>50, \"Pass\", \"Fail\"). This tells the computer: 'If the mark in box A1 is bigger than 50, show the word Pass. If not, show the word Fail.' It grades the whole class for you!",
                shortcut: "Type =IF( to begin the logic test",
                imgSrc: "images/ex-32-if.jpg"
            },
            {
                heading: "COUNT vs COUNTA",
                text: "If you want to know how many students took a test, don't count with your finger! Type =COUNT(A1:A50) to count boxes that have Numbers. But if you want to count a list of student Names (which are words), you must use =COUNTA(A1:A50).",
                shortcut: "Type =COUNTA( to count boxes that have words in them",
                imgSrc: "images/ex-33-count.jpg"
            }
        ]
    },
    {
        id: "chapter11",
        title: "Chapter 11: Advanced Searching (Lookups)",
        topics: [
            {
                heading: "VLOOKUP (The Digital Phonebook)",
                text: "Imagine you only know a student's Roll Number, but you need their Phone Number from a giant school list. You type =VLOOKUP(Roll_Number, Big_Table, Column_Number, FALSE). Excel searches the giant table for that Roll Number and brings back their phone number instantly!",
                shortcut: "Type =VLOOKUP( to start searching the table",
                imgSrc: "images/ex-34-vlookup.jpg"
            },
            {
                heading: "XLOOKUP (The Modern Upgrade)",
                text: "If you have the newest version of Excel, XLOOKUP is much easier. You just type =XLOOKUP(What_To_Find, Where_To_Look, What_To_Bring_Back). It never gets confused and is much faster than the old VLOOKUP.",
                shortcut: "Type =XLOOKUP( to start the modern search",
                imgSrc: "images/ex-35-xlookup.jpg"
            }
        ]
    },
    {
        id: "chapter12",
        title: "Chapter 12: The Ultimate Summary (Pivot Tables)",
        topics: [
            {
                heading: "What is a Pivot Table?",
                text: "If you have a messy list of 10,000 fee payments showing different dates and classes, it is impossible to read. A Pivot Table takes that huge mess and automatically squishes it into a tiny, neat summary. It can answer questions like 'How much money did Class 8 pay in total?' in 3 seconds.",
                shortcut: "Alt + N, V (Instantly creates a new Pivot Table)",
                imgSrc: "images/ex-36-pivot-intro.jpg"
            },
            {
                heading: "Building Your First Pivot Table",
                text: "Click anywhere inside your messy data. Go to 'Insert' and click 'PivotTable'. A new screen opens. On the right side, just drag 'Class Name' into the 'Rows' box, and drag 'Money Paid' into the 'Values' box. Excel does all the crazy math instantly!",
                shortcut: "Use the mouse to drag and drop words on the right side panel",
                imgSrc: "images/ex-37-pivot-build.jpg"
            }
        ]
    },
    {
        id: "chapter13",
        title: "Chapter 13: Printing & Copying Secrets",
        topics: [
            {
                heading: "Fit to One Page (For Printing)",
                text: "Printing wide Excel sheets can be a disaster (half the table prints on a second piece of paper). Go to 'File' > 'Print'. Look at the bottom settings and change 'No Scaling' to 'Fit All Columns on One Page'. The computer will shrink it to fit perfectly on the paper.",
                shortcut: "Ctrl + P (Opens the Print menu)",
                imgSrc: "images/ex-38-fitprint.jpg"
            },
            {
                heading: "Setting the Print Area",
                text: "If you have a huge spreadsheet, but you only want to print a tiny table in the corner, highlight just that table. Go to the 'Page Layout' tab, click 'Print Area', and select 'Set Print Area'. Now, the printer will ignore everything else.",
                shortcut: "Alt + P, R, S (Sets the Print Area)",
                imgSrc: "images/ex-39-printarea.jpg"
            },
            {
                heading: "Paste Special (Values Only)",
                text: "If you copy a box that has math inside it (like =A1+B1) and paste it somewhere else, it might break and show an error. To fix this, copy it, right-click where you want to paste, and choose 'Paste as Values' (the icon with a 123). This drops only the final answer, leaving the math behind.",
                shortcut: "Ctrl + Alt + V (Opens Paste Special menu)",
                imgSrc: "images/ex-40-pastespecial.jpg"
            }
        ]
    },
    {
        id: "chapter14",
        title: "Chapter 14: Security & Automation",
        topics: [
            {
                heading: "Protecting a Sheet (Glass Cover)",
                text: "If you spent hours writing hard formulas, you don't want a student to accidentally delete them! Go to the 'Review' tab and click 'Protect Sheet'. Type a secret password. It places an invisible glass cover over your work. People can see it, but they cannot click or change the boxes.",
                shortcut: "Alt + R, P, S (Protects the current page)",
                imgSrc: "images/ex-41-protect.jpg"
            },
            {
                heading: "Locking the Entire File",
                text: "To stop someone from even opening the Excel file (like a private exam paper), go to 'File' > 'Info' > 'Protect Workbook' > 'Encrypt with Password'. Warning: If you forget the password, the file is locked forever! Microsoft cannot open it for you.",
                shortcut: "Alt + F, I, P, E (Locks the file with a password)",
                imgSrc: "images/ex-42-encrypt.jpg"
            }
        ]
    },
    {
        id: "chapter15",
        title: "Chapter 15: The Secret Pro Tools",
        topics: [
            {
                heading: "Locking a Box (The Dollar Sign $)",
                text: "Sometimes when you drag the green Autofill dot, your math formula breaks because the boxes move down! To 'lock' a box in place so it never moves, put Dollar signs in front of the letter and number (like $A$1). Now it is glued in place forever!",
                shortcut: "F4 (Press this while typing a formula to add the $ signs instantly)",
                imgSrc: "images/ex-44-dollarsign.jpg"
            },
            {
                heading: "The Format Painter (Magic Brush)",
                text: "If you painted a box yellow, made the text bold, and drew a thick border, you don't have to repeat those steps for the next box. Click the finished box, click the 'Format Painter' brush icon, and wipe it over the new box to copy the design instantly!",
                shortcut: "Alt + H, F, P (Selects the Format Painter)",
                imgSrc: "images/ex-45-formatpainter.jpg"
            },
            {
                heading: "Wrapping Text (Fitting Big Sentences)",
                text: "If you type a really long sentence in a box, it spills over and hides behind the next box. Instead of making the column super wide, click the box and hit 'Wrap Text' in the Home tab. It makes the box taller and stacks the words neatly inside!",
                shortcut: "Alt + H, W (Wraps the text instantly)",
                imgSrc: "images/ex-46-wraptext.jpg"
            }
        ]
    },
    {
        id: "chapter16",
        title: "Chapter 16: Speedy Navigation",
        topics: [
            {
                heading: "Teleporting Around Huge Lists",
                text: "If your list has 5,000 students, do not use the mouse scroll wheel—it will take forever! Hold the 'Ctrl' key and press the 'Down Arrow' to instantly teleport to the very bottom of the list. Press 'Up Arrow' to teleport back to the top.",
                shortcut: "Ctrl + Arrow Keys (Teleport to the edges of your data)",
                imgSrc: "images/ex-47-teleport.jpg"
            },
            {
                heading: "Selecting Whole Rows or Columns",
                text: "To select an entire row to delete it or paint it, you don't need to carefully drag your mouse all the way across the screen. Just click any box and use these quick keyboard buttons to highlight the entire line in one blink of an eye.",
                shortcut: "Shift + Space (Select Row) | Ctrl + Space (Select Column)",
                imgSrc: "images/ex-48-selectall.jpg"
            }
        ]
    },
    {
        id: "chapter17",
        title: "Chapter 17: DCA Exclusive (Data Entry & Formatting)",
        topics: [
            {
                heading: "Professional Data Entry & Tables",
                text: "In office jobs, data entry must be fast and accurate. Use Excel 'Tables' (Insert > Table) to automatically format your data with banded rows and built-in filters. This makes managing hundreds of employee or student records effortless.",
                shortcut: "Ctrl + T (Instantly turns your data into a smart Table)",
                imgSrc: "images/ex-49-data-entry.jpg"
            },
            {
                heading: "Advanced Formulas & Automation",
                text: "DCA students must master dynamic formulas. Combine functions like IF, VLOOKUP, and AutoSum to create automated salary sheets or mark sheets that calculate totals, grades, and tax deductions instantly without a calculator.",
                shortcut: "Alt + = (AutoSum) | F4 (Locks a cell reference)",
                imgSrc: "images/ex-50-advanced-formulas.jpg"
            },
            {
                heading: "Page Setup, Printing & PDF",
                text: "Excel sheets often look terrible on paper if not set up correctly. Go to Page Layout > Print Area to select exactly what to print. Always use 'Fit to One Page' scaling before printing. Finally, save your important financial reports as a PDF (File > Export) so nobody can edit your numbers.",
                shortcut: "Ctrl + P (Opens Print Preview to check margins)",
                imgSrc: "images/ex-51-print-pdf.jpg"
            },
            {
                heading: "DCA Practice Assignments",
                text: "Your practical tasks: 1. Create a monthly student attendance register using Tables and Conditional Formatting (Red for Absent). 2. Build a full Mark Sheet using the IF formula to automatically calculate Pass/Fail grades. 3. Set the Print Area for the Mark Sheet and save it as a PDF.",
                shortcut: "Save all assignments in your personal DCA folder!",
                imgSrc: "images/ex-52-assignments.jpg"
            }
        ]
    },
    {
        id: "chapter18",
        title: "Chapter 18 (All Formulas): Complete MS Excel Formulas Reference",
        topics: [
            {
                heading: "1. Formula Rules, Operators, Cell References & Error Codes",
                text: "Every Excel formula starts with an equals sign (=). Understanding operators, references, and errors is the foundation for all 450+ Excel functions.\n\n" +
                      "ARITHMETIC & TEXT OPERATORS:\n" +
                      "• + (Addition): =A1+B1\n" +
                      "• - (Subtraction / Negation): =A1-B1\n" +
                      "• * (Multiplication): =A1*B1\n" +
                      "• / (Division): =A1/B1\n" +
                      "• ^ (Exponent / Power): =2^3 (returns 8)\n" +
                      "• % (Percentage): =50% (equals 0.5)\n" +
                      "• & (Text Join / Concatenation): =A1 & \" \" & B1\n\n" +
                      "COMPARISON & REFERENCE OPERATORS:\n" +
                      "• = (Equal), <> (Not Equal), > (Greater), < (Less), >= (Greater or Equal), <= (Less or Equal)\n" +
                      "• : (Range Operator): A1:A10\n" +
                      "• , (Union Operator): SUM(A1:A5, C1:C5)\n" +
                      "• Space (Intersection Operator): =A1:C5 B1:B10\n" +
                      "• # (Spill Range Operator): =SUM(A1#) sums an entire dynamic array\n" +
                      "• @ (Implicit Intersection): Returns a single value from a range\n\n" +
                      "CELL REFERENCES & WILDCARDS:\n" +
                      "• Relative (A1): Shifts when copied.\n" +
                      "• Absolute ($A$1): Locked row and column.\n" +
                      "• Mixed ($A1 or A$1): Locks only column or only row.\n" +
                      "• Cross-Sheet: =Sheet2!A1 | Cross-Workbook: =[Budget.xlsx]Sheet1!$A$1\n" +
                      "• Wildcards: * (any characters), ? (one character), ~ (escape *, ?, ~)\n\n" +
                      "ALL EXCEL ERROR CODES:\n" +
                      "• #DIV/0! — Division by zero or an empty cell.\n" +
                      "• #N/A — Value not found (common in VLOOKUP/XLOOKUP/MATCH).\n" +
                      "• #NAME? — Misspelled function name or unquoted text.\n" +
                      "• #VALUE! — Wrong data type (e.g., adding text to a number).\n" +
                      "• #REF! — Invalid or deleted cell reference.\n" +
                      "• #NUM! — Invalid numeric calculation (e.g., SQRT of negative number).\n" +
                      "• #NULL! — Incorrect range intersection (missing comma or colon).\n" +
                      "• #SPILL! — Dynamic array output is blocked by existing data.\n" +
                      "• #CALC! — Calculation engine error (e.g., empty array in FILTER).\n" +
                      "• #FIELD! / #CONNECT! / #BLOCKED! / #UNKNOWN! — Linked data type or external connection errors.",
                shortcut: "Ctrl + ` (Show/Hide all formulas) | F4 (Toggle $ absolute lock) | F9 (Evaluate selected formula)"
            },
            {
                heading: "2. Math & Arithmetic Functions (Core & Conditional)",
                text: "• =SUM(num1, [num2], ...) — Adds all numbers in ranges. Example: =SUM(A1:A10)\n" +
                      "• =SUMIF(range, criteria, [sum_range]) — Sums cells meeting 1 condition. Example: =SUMIF(A1:A10, \">50\", B1:B10)\n" +
                      "• =SUMIFS(sum_range, criteria_range1, criteria1, ...) — Sums cells meeting multiple conditions. Example: =SUMIFS(C1:C10, A1:A10, \"Class 8\", B1:B10, \"Paid\")\n" +
                      "• =SUMPRODUCT(array1, [array2], ...) — Multiplies matching items across arrays and sums results. Example: =SUMPRODUCT(A1:A5, B1:B5)\n" +
                      "• =SUMSQ(num1, [num2], ...) — Returns the sum of the squares of arguments.\n" +
                      "• =SUMX2MY2(array_x, array_y) — Sum of difference of squares (x^2 - y^2).\n" +
                      "• =SUMX2PY2(array_x, array_y) — Sum of sum of squares (x^2 + y^2).\n" +
                      "• =SUMXMY2(array_x, array_y) — Sum of squares of differences (x - y)^2.\n" +
                      "• =PRODUCT(num1, [num2], ...) — Multiplies all given numbers. Example: =PRODUCT(A1:A4)\n" +
                      "• =QUOTIENT(numerator, denominator) — Returns integer portion of division. Example: =QUOTIENT(10, 3) -> 3\n" +
                      "• =MOD(number, divisor) — Returns remainder after division. Example: =MOD(10, 3) -> 1\n" +
                      "• =ABS(number) — Returns absolute (positive) value. Example: =ABS(-25) -> 25\n" +
                      "• =SIGN(number) — Returns 1 (positive), 0 (zero), or -1 (negative).\n" +
                      "• =POWER(number, power) — Raises a number to a power. Example: =POWER(5, 2) -> 25\n" +
                      "• =SQRT(number) — Returns positive square root. Example: =SQRT(81) -> 9\n" +
                      "• =SQRTPI(number) — Returns square root of (number * pi).\n" +
                      "• =EXP(number) — Returns e raised to the power of number.\n" +
                      "• =LN(number) — Returns natural logarithm (base e) of a number.\n" +
                      "• =LOG(number, [base]) — Returns logarithm to any specified base. Example: =LOG(8, 2) -> 3\n" +
                      "• =LOG10(number) — Returns base-10 logarithm. Example: =LOG10(1000) -> 3\n" +
                      "• =FACT(number) — Returns factorial (n!). Example: =FACT(5) -> 120\n" +
                      "• =FACTDOUBLE(number) — Returns double factorial (n!!).\n" +
                      "• =GCD(num1, [num2], ...) — Greatest Common Divisor. Example: =GCD(24, 36) -> 12\n" +
                      "• =LCM(num1, [num2], ...) — Least Common Multiple. Example: =LCM(4, 6) -> 12\n" +
                      "• =COMBIN(number, number_chosen) — Combinations without repetition.\n" +
                      "• =COMBINA(number, number_chosen) — Combinations with repetition.\n" +
                      "• =PERMUT(number, number_chosen) — Permutations without repetition.\n" +
                      "• =PERMUTATIONA(number, number_chosen) — Permutations with repetition.\n" +
                      "• =MULTINOMIAL(num1, [num2], ...) — Ratio of factorial of sum to product of factorials.\n" +
                      "• =SERIESSUM(x, n, m, coefficients) — Sum of a power series.\n" +
                      "• =SUBTOTAL(function_num, ref1, ...) — Calculates sum/avg/count ignoring filtered/hidden rows. Example: =SUBTOTAL(109, A2:A50)\n" +
                      "• =AGGREGATE(function_num, options, ref1, [k]) — Like SUBTOTAL, can also ignore error values and nested subtotals.",
                shortcut: "Alt + = (AutoSum) | Shift + F3 (Insert Function Dialog)"
            },
            {
                heading: "3. Rounding, Random, Matrix & Number System Functions",
                text: "ROUNDING FUNCTIONS:\n" +
                      "• =ROUND(number, num_digits) — Rounds to specified decimal places. Example: =ROUND(3.146, 2) -> 3.15\n" +
                      "• =ROUNDUP(number, num_digits) — Always rounds away from zero. Example: =ROUNDUP(3.11, 1) -> 3.2\n" +
                      "• =ROUNDDOWN(number, num_digits) — Always rounds toward zero. Example: =ROUNDDOWN(3.99, 1) -> 3.9\n" +
                      "• =MROUND(number, multiple) — Rounds to nearest multiple. Example: =MROUND(17, 5) -> 15\n" +
                      "• =INT(number) — Rounds down to nearest integer. Example: =INT(8.9) -> 8, =INT(-8.9) -> -9\n" +
                      "• =TRUNC(number, [num_digits]) — Cuts off decimals without rounding. Example: =TRUNC(-8.9) -> -8\n" +
                      "• =CEILING.MATH(number, [significance], [mode]) — Rounds up to nearest integer or multiple.\n" +
                      "• =CEILING.PRECISE(number, [significance]) / =ISO.CEILING(number, [significance]) — Rounds up regardless of sign.\n" +
                      "• =FLOOR.MATH(number, [significance], [mode]) — Rounds down to nearest integer or multiple.\n" +
                      "• =FLOOR.PRECISE(number, [significance]) — Rounds down regardless of sign.\n" +
                      "• =EVEN(number) — Rounds up away from zero to nearest even integer.\n" +
                      "• =ODD(number) — Rounds up away from zero to nearest odd integer.\n\n" +
                      "RANDOM & SEQUENCE FUNCTIONS:\n" +
                      "• =RAND() — Random decimal between 0 and 1 (recalculates on change).\n" +
                      "• =RANDBETWEEN(bottom, top) — Random whole number between bounds. Example: =RANDBETWEEN(1, 100)\n" +
                      "• =RANDARRAY([rows], [columns], [min], [max], [whole_number]) — Generates an array of random numbers (Excel 365).\n" +
                      "• =SEQUENCE(rows, [columns], [start], [step]) — Generates a sequential list of numbers (Excel 365). Example: =SEQUENCE(10, 1, 1, 1)\n\n" +
                      "NUMBER SYSTEMS & MATRIX MATH:\n" +
                      "• =ROMAN(number, [form]) — Converts Arabic number to Roman numerals. Example: =ROMAN(2026) -> MMXXVI\n" +
                      "• =ARABIC(text) — Converts Roman numeral back to Arabic number. Example: =ARABIC(\"XLII\") -> 42\n" +
                      "• =BASE(number, radix, [min_length]) — Converts number into text in another base (2 to 36).\n" +
                      "• =DECIMAL(text, radix) — Converts text in a given base back to base-10 decimal.\n" +
                      "• =MDETERM(array) — Returns matrix determinant of an array.\n" +
                      "• =MINVERSE(array) — Returns inverse matrix of an array.\n" +
                      "• =MMULT(array1, array2) — Returns matrix product of two arrays.\n" +
                      "• =MUNIT(dimension) — Returns identity (unit) matrix of specified dimension.",
                shortcut: "F9 (Recalculate RAND and RANDBETWEEN values instantly)"
            },
            {
                heading: "4. Trigonometry & Hyperbolic Functions",
                text: "ANGLE CONVERSION & CONSTANTS:\n" +
                      "• =PI() — Returns mathematical constant Pi (3.14159265358979).\n" +
                      "• =RADIANS(angle) — Converts degrees to radians. Example: =RADIANS(180) -> 3.14159\n" +
                      "• =DEGREES(angle) — Converts radians to degrees. Example: =DEGREES(PI()) -> 180\n\n" +
                      "TRIGONOMETRIC FUNCTIONS (Inputs in Radians):\n" +
                      "• =SIN(number) / =COS(number) / =TAN(number) — Sine, Cosine, Tangent. Example: =SIN(RADIANS(30)) -> 0.5\n" +
                      "• =CSC(number) / =SEC(number) / =COT(number) — Cosecant, Secant, Cotangent.\n" +
                      "• =ASIN(number) / =ACOS(number) / =ATAN(number) — Inverse Sine, Cosine, Tangent (returns radians).\n" +
                      "• =ATAN2(x_num, y_num) — Arctangent from x and y coordinates.\n" +
                      "• =ACOT(number) — Principal value of arccotangent.\n\n" +
                      "HYPERBOLIC FUNCTIONS:\n" +
                      "• =SINH(number) / =COSH(number) / =TANH(number) — Hyperbolic Sine, Cosine, Tangent.\n" +
                      "• =CSCH(number) / =SECH(number) / =COTH(number) — Hyperbolic Cosecant, Secant, Cotangent.\n" +
                      "• =ASINH(number) / =ACOSH(number) / =ATANH(number) / =ACOTH(number) — Inverse Hyperbolic functions.",
                shortcut: "Wrap degree angles in RADIANS(), e.g., =COS(RADIANS(60))"
            },
            {
                heading: "5. Logical, Error-Handling & LAMBDA Functions",
                text: "CORE LOGICAL FUNCTIONS:\n" +
                      "• =IF(logical_test, value_if_true, [value_if_false]) — Decision making. Example: =IF(A1>=33, \"Pass\", \"Fail\")\n" +
                      "• =IFS(test1, value1, [test2, value2], ...) — Multiple IF checks without nesting. Example: =IFS(A1>=90, \"A\", A1>=75, \"B\", TRUE, \"C\")\n" +
                      "• =SWITCH(expression, val1, res1, ..., [default]) — Matches one value against a list of exact cases. Example: =SWITCH(A1, 1, \"Sun\", 2, \"Mon\", \"Other\")\n" +
                      "• =AND(logical1, [logical2], ...) — Returns TRUE only if ALL conditions are true.\n" +
                      "• =OR(logical1, [logical2], ...) — Returns TRUE if ANY condition is true.\n" +
                      "• =NOT(logical) — Reverses TRUE to FALSE and FALSE to TRUE.\n" +
                      "• =XOR(logical1, [logical2], ...) — Exclusive OR: TRUE when an odd number of inputs are TRUE.\n" +
                      "• =TRUE() / =FALSE() — Returns logical constants TRUE or FALSE.\n\n" +
                      "ERROR HANDLING:\n" +
                      "• =IFERROR(value, value_if_error) — Replaces any error (#DIV/0!, #N/A, etc.) with custom output. Example: =IFERROR(A1/B1, 0)\n" +
                      "• =IFNA(value, value_if_na) — Specifically catches #N/A errors from lookup formulas.\n\n" +
                      "MODERN PROGRAMMABLE FUNCTIONS (Excel 365):\n" +
                      "• =LET(name1, val1, ..., calculation) — Assigns variable names inside a formula for speed and readability. Example: =LET(x, A1*2, x+10)\n" +
                      "• =LAMBDA([param1, ...], calculation) — Creates reusable custom Excel functions without VBA.\n" +
                      "• =ISOMITTED(argument) — Checks if an optional parameter in a LAMBDA was left blank.\n" +
                      "• =MAP(array1, ..., lambda) — Applies a LAMBDA to every individual value in an array.\n" +
                      "• =REDUCE([initial_value], array, lambda) — Reduces an array to a single accumulated value.\n" +
                      "• =SCAN([initial_value], array, lambda) — Returns an array of intermediate running totals/values.\n" +
                      "• =MAKEARRAY(rows, cols, lambda) — Builds a custom array of specified size via LAMBDA.\n" +
                      "• =BYROW(array, lambda) — Applies a LAMBDA to each row and returns one result per row.\n" +
                      "• =BYCOL(array, lambda) — Applies a LAMBDA to each column and returns one result per column.",
                shortcut: "Wrap risky formulas in =IFERROR(formula, \"-\") to keep sheets clean"
            },
            {
                heading: "6. Lookup & Reference Functions (Classic & Modern)",
                text: "• =XLOOKUP(lookup_val, lookup_array, return_array, [if_not_found], [match_mode], [search_mode]) — Modern replacement for VLOOKUP/HLOOKUP; searches left, right, up, or down. Example: =XLOOKUP(E2, A2:A50, C2:C50, \"Not Found\")\n" +
                      "• =XMATCH(lookup_val, lookup_array, [match_mode], [search_mode]) — Returns relative position of an item (modern MATCH).\n" +
                      "• =VLOOKUP(lookup_val, table_array, col_index_num, [range_lookup]) — Vertical search in leftmost column; use FALSE (0) for exact match.\n" +
                      "• =HLOOKUP(lookup_val, table_array, row_index_num, [range_lookup]) — Horizontal search in top row.\n" +
                      "• =LOOKUP(lookup_val, lookup_vector, [result_vector]) — Legacy approximate lookup (requires sorted data).\n" +
                      "• =INDEX(array, row_num, [column_num]) — Returns value/reference at the intersection of row and column. Example: =INDEX(A2:C10, 3, 2)\n" +
                      "• =MATCH(lookup_val, lookup_array, [match_type]) — Returns position of an item (0 = exact). Often paired as INDEX/MATCH.\n" +
                      "• =CHOOSE(index_num, value1, [value2], ...) — Picks a value from a list by position number. Example: =CHOOSE(2, \"Red\", \"Green\", \"Blue\") -> \"Green\"\n" +
                      "• =OFFSET(reference, rows, cols, [height], [width]) — Returns a dynamic reference shifted from a starting cell.\n" +
                      "• =INDIRECT(ref_text, [a1]) — Converts a text string into a live cell reference. Example: =INDIRECT(\"A\" & B1)\n" +
                      "• =ROW([reference]) / =ROWS(array) — Returns row number / counts total rows in a range.\n" +
                      "• =COLUMN([reference]) / =COLUMNS(array) — Returns column number / counts total columns in a range.\n" +
                      "• =ADDRESS(row_num, col_num, [abs_num], [a1], [sheet_text]) — Builds a cell address as text. Example: =ADDRESS(1, 1) -> \"$A$1\"\n" +
                      "• =AREAS(reference) — Returns count of separate areas in a reference.\n" +
                      "• =TRANSPOSE(array) — Flips rows into columns and columns into rows.\n" +
                      "• =HYPERLINK(link_location, [friendly_name]) — Creates a clickable link to a webpage, file, or cell.\n" +
                      "• =FORMULATEXT(reference) — Displays the actual formula inside another cell as readable text.\n" +
                      "• =GETPIVOTDATA(data_field, pivot_table, [field1, item1], ...) — Pulls specific summary data from a PivotTable.\n" +
                      "• =RTD(progID, server, topic1, ...) — Retrieves real-time data from a COM automation server.\n" +
                      "• =IMAGE(source, [alt_text], [sizing], [height], [width]) — Inserts an image from a URL directly inside a cell (Excel 365).\n" +
                      "• =STOCKHISTORY(stock, start_date, [end_date], [interval], ...) — Pulls historical stock/currency prices (Excel 365).",
                shortcut: "Use XLOOKUP instead of VLOOKUP whenever available — it never breaks when columns move!"
            },
            {
                heading: "7. Dynamic Array & Data Shaping Functions (Excel 365 / 2021+)",
                text: "Dynamic array formulas automatically spill results into neighboring cells without Ctrl+Shift+Enter:\n\n" +
                      "FILTERING, SORTING & DEDUPLICATION:\n" +
                      "• =FILTER(array, include, [if_empty]) — Extracts rows matching conditions. Example: =FILTER(A2:C50, C2:C50=\"Pass\", \"None\")\n" +
                      "• =SORT(array, [sort_index], [sort_order], [by_col]) — Dynamically sorts a table (1 = Asc, -1 = Desc).\n" +
                      "• =SORTBY(array, by_array1, [sort_order1], ...) — Sorts a range based on values in another range.\n" +
                      "• =UNIQUE(array, [by_col], [exactly_once]) — Extracts a clean list of unique values without duplicates.\n\n" +
                      "STACKING, RESHAPING & SLICING ARRAYS:\n" +
                      "• =VSTACK(array1, [array2], ...) — Stacks multiple ranges vertically into one list.\n" +
                      "• =HSTACK(array1, [array2], ...) — Joins multiple ranges side-by-side horizontally.\n" +
                      "• =TOCOL(array, [ignore], [scan_by_col]) — Flattens a 2D table into a single vertical column.\n" +
                      "• =TOROW(array, [ignore], [scan_by_col]) — Flattens a 2D table into a single horizontal row.\n" +
                      "• =WRAPROWS(vector, wrap_count, [pad_with]) — Wraps a 1D list into rows of fixed width.\n" +
                      "• =WRAPCOLS(vector, wrap_count, [pad_with]) — Wraps a 1D list into columns of fixed height.\n" +
                      "• =TAKE(array, rows, [columns]) — Keeps first/last N rows or columns (use negative numbers for end).\n" +
                      "• =DROP(array, rows, [columns]) — Removes first/last N rows or columns.\n" +
                      "• =CHOOSECOLS(array, col_num1, [col_num2], ...) — Extracts specific columns in any order.\n" +
                      "• =CHOOSEROWS(array, row_num1, [row_num2], ...) — Extracts specific rows in any order.\n" +
                      "• =EXPAND(array, rows, [columns], [pad_with]) — Enlarges an array to specified dimensions.\n" +
                      "• =TRIMRANGE(range, [trim_rows], [trim_cols]) — Trims blank leading/trailing rows and columns.\n\n" +
                      "FORMULA-BASED PIVOT SUMMARIES:\n" +
                      "• =GROUPBY(row_fields, values, function, [field_headers], [total_depth], ...) — Creates a live Pivot-style summary table via formula.\n" +
                      "• =PIVOTBY(row_fields, col_fields, values, function, ...) — Creates a 2D row-and-column Pivot summary via formula.\n" +
                      "• =PERCENTOF(data_subset, data_all) — Calculates percentage share of total (ideal inside GROUPBY/PIVOTBY).",
                shortcut: "Reference an entire spilled formula result by adding # (e.g., =COUNTA(E2#))"
            },
            {
                heading: "8. Text & String Functions (Classic & Formatting)",
                text: "JOINING & EXTRACTING TEXT:\n" +
                      "• =CONCAT(text1, [text2], ...) — Joins ranges or text strings together (replaces CONCATENATE).\n" +
                      "• =CONCATENATE(text1, [text2], ...) — Legacy function to join individual text strings.\n" +
                      "• =TEXTJOIN(delimiter, ignore_empty, text1, ...) — Joins ranges with a separator. Example: =TEXTJOIN(\", \", TRUE, A1:A5)\n" +
                      "• =LEFT(text, [num_chars]) — Extracts characters from the start. Example: =LEFT(\"Excel\", 2) -> \"Ex\"\n" +
                      "• =RIGHT(text, [num_chars]) — Extracts characters from the end. Example: =RIGHT(\"Excel\", 3) -> \"cel\"\n" +
                      "• =MID(text, start_num, num_chars) — Extracts text from the middle. Example: =MID(\"Excellent\", 3, 4) -> \"cell\"\n" +
                      "• =LEN(text) — Counts total characters including spaces.\n\n" +
                      "SEARCHING, REPLACING & CLEANING:\n" +
                      "• =FIND(find_text, within_text, [start_num]) — Finds position of text (CASE-SENSITIVE, no wildcards).\n" +
                      "• =SEARCH(find_text, within_text, [start_num]) — Finds position of text (case-insensitive, supports * and ?).\n" +
                      "• =SUBSTITUTE(text, old_text, new_text, [instance_num]) — Replaces specific text matches.\n" +
                      "• =REPLACE(old_text, start_num, num_chars, new_text) — Replaces text by position and length.\n" +
                      "• =UPPER(text) / =LOWER(text) / =PROPER(text) — Converts to ALL CAPS, lowercase, or Title Case.\n" +
                      "• =TRIM(text) — Removes extra leading, trailing, and duplicate spaces.\n" +
                      "• =CLEAN(text) — Removes non-printable control characters from imported data.\n" +
                      "• =EXACT(text1, text2) — Case-sensitive comparison returning TRUE or FALSE.\n" +
                      "• =REPT(text, number_times) — Repeats text a set number of times. Example: =REPT(\"★\", 5)\n\n" +
                      "CONVERTING & CHARACTER CODES:\n" +
                      "• =TEXT(value, format_text) — Formats numbers/dates as text. Example: =TEXT(TODAY(), \"dd-mmm-yyyy\")\n" +
                      "• =VALUE(text) — Converts a numeric text string into a real number.\n" +
                      "• =NUMBERVALUE(text, [decimal_sep], [group_sep]) — Converts locale-specific number text to a number.\n" +
                      "• =VALUETOTEXT(value, [format]) / =ARRAYTOTEXT(array, [format]) — Converts values or arrays into text.\n" +
                      "• =FIXED(number, [decimals], [no_commas]) — Rounds and formats number as text.\n" +
                      "• =DOLLAR(number, [decimals]) — Formats a number as currency text.\n" +
                      "• =T(value) — Returns text if value is text, otherwise empty string \"\".\n" +
                      "• =CHAR(number) / =CODE(text) — Converts ASCII code (1-255) to character and vice versa. Example: =CHAR(10) inserts a line break.\n" +
                      "• =UNICHAR(number) / =UNICODE(text) — Converts Unicode number to character (including emojis) and vice versa.\n" +
                      "• =ASC(text) / =DBCS(text) / =JIS(text) / =BAHTTEXT(number) / =PHONETIC(ref) — Asian language & currency text utilities.",
                shortcut: "Use =TRIM(PROPER(A1)) to instantly clean messy names!"
            },
            {
                heading: "9. Modern Text Splitting, Regex & Translation Functions (Excel 365)",
                text: "SMART TEXT SPLITTING:\n" +
                      "• =TEXTBEFORE(text, delimiter, [instance_num], [match_mode], ...) — Extracts all text before a delimiter. Example: =TEXTBEFORE(\"rahul@gmail.com\", \"@\") -> \"rahul\"\n" +
                      "• =TEXTAFTER(text, delimiter, [instance_num], [match_mode], ...) — Extracts all text after a delimiter. Example: =TEXTAFTER(\"rahul@gmail.com\", \"@\") -> \"gmail.com\"\n" +
                      "• =TEXTSPLIT(text, col_delimiter, [row_delimiter], [ignore_empty], ...) — Splits one cell into multiple columns/rows dynamically. Example: =TEXTSPLIT(\"Red,Green,Blue\", \",\")\n\n" +
                      "REGULAR EXPRESSIONS (REGEX):\n" +
                      "• =REGEXTEST(text, pattern, [case_sensitivity]) — Returns TRUE if text matches a regex pattern (e.g., validating emails/phone numbers).\n" +
                      "• =REGEXEXTRACT(text, pattern, [return_mode], [case_sensitivity]) — Extracts matching substrings using regex. Example: =REGEXEXTRACT(A1, \"[0-9]+\")\n" +
                      "• =REGEXREPLACE(text, pattern, replacement, [occurrence], [case_sensitivity]) — Replaces text matching a regex pattern.\n\n" +
                      "CLOUD LANGUAGE FUNCTIONS:\n" +
                      "• =TRANSLATE(text, [source_language], [target_language]) — Translates text between languages via Microsoft Translator.\n" +
                      "• =DETECTLANGUAGE(text) — Identifies the language code (e.g., \"en\", \"hi\") of text in a cell.",
                shortcut: "Use =TEXTSPLIT(A1, \" \") to split Full Name into First & Last Name automatically"
            },
            {
                heading: "10. Date & Time Functions",
                text: "Excel stores dates as serial numbers (Jan 1, 1900 = 1) and times as decimals (12:00 PM = 0.5).\n\n" +
                      "CURRENT DATE & BUILDING DATES:\n" +
                      "• =TODAY() — Current date (updates automatically every day).\n" +
                      "• =NOW() — Current date and exact time.\n" +
                      "• =DATE(year, month, day) — Combines separate numbers into a valid date. Example: =DATE(2026, 8, 15)\n" +
                      "• =TIME(hour, minute, second) — Builds a valid time value. Example: =TIME(14, 30, 0) -> 2:30 PM\n" +
                      "• =DATEVALUE(date_text) / =TIMEVALUE(time_text) — Converts text dates/times into real Excel date/time numbers.\n\n" +
                      "EXTRACTING PARTS OF DATE & TIME:\n" +
                      "• =DAY(serial_num) / =MONTH(serial_num) / =YEAR(serial_num) — Extracts day (1-31), month (1-12), or year.\n" +
                      "• =HOUR(serial_num) / =MINUTE(serial_num) / =SECOND(serial_num) — Extracts hour (0-23), minute, or second.\n" +
                      "• =WEEKDAY(serial_num, [return_type]) — Returns day of week number (1=Sun to 7=Sat by default).\n" +
                      "• =WEEKNUM(serial_num, [return_type]) — Returns week number of the year (1-53).\n" +
                      "• =ISOWEEKNUM(date) — Returns ISO 8601 standard week number.\n\n" +
                      "DATE CALCULATIONS & WORKING DAYS:\n" +
                      "• =DATEDIF(start_date, end_date, unit) — Hidden gem for age/tenure! Units: \"Y\" (years), \"M\" (months), \"D\" (days), \"YM\", \"MD\". Example: =DATEDIF(A1, TODAY(), \"Y\")\n" +
                      "• =DAYS(end_date, start_date) — Exact number of days between two dates.\n" +
                      "• =DAYS360(start_date, end_date, [method]) — Days between dates based on a 360-day financial year.\n" +
                      "• =EDATE(start_date, months) — Shifts a date forward or backward by exact months. Example: =EDATE(A1, 6)\n" +
                      "• =EOMONTH(start_date, months) — Returns the last day of the month N months away. Example: =EOMONTH(TODAY(), 0)\n" +
                      "• =NETWORKDAYS(start_date, end_date, [holidays]) — Counts working days (Mon-Fri) excluding optional holidays.\n" +
                      "• =NETWORKDAYS.INTL(start_date, end_date, [weekend], [holidays]) — Counts working days with custom weekends (e.g., Sunday-only = 11).\n" +
                      "• =WORKDAY(start_date, days, [holidays]) — Finds a future/past date skipping weekends & holidays.\n" +
                      "• =WORKDAY.INTL(start_date, days, [weekend], [holidays]) — Same as WORKDAY with custom weekend days.\n" +
                      "• =YEARFRAC(start_date, end_date, [basis]) — Returns exact fraction of a year between two dates.",
                shortcut: "Ctrl + ; (Insert static today's date) | Ctrl + Shift + ; (Insert static current time)"
            },
            {
                heading: "11. Statistical Functions — Counting, Averages, Min/Max & Ranking",
                text: "COUNTING FUNCTIONS:\n" +
                      "• =COUNT(val1, [val2], ...) — Counts cells containing numbers only.\n" +
                      "• =COUNTA(val1, [val2], ...) — Counts all non-empty cells (text, numbers, dates).\n" +
                      "• =COUNTBLANK(range) — Counts completely empty cells in a range.\n" +
                      "• =COUNTIF(range, criteria) — Counts cells matching 1 condition. Example: =COUNTIF(B2:B50, \"Present\")\n" +
                      "• =COUNTIFS(range1, crit1, range2, crit2, ...) — Counts cells matching multiple conditions.\n\n" +
                      "AVERAGES & CENTRAL TENDENCY:\n" +
                      "• =AVERAGE(num1, [num2], ...) — Arithmetic mean of numbers.\n" +
                      "• =AVERAGEA(val1, [val2], ...) — Average including text (as 0) and TRUE (as 1).\n" +
                      "• =AVERAGEIF(range, criteria, [avg_range]) — Average of cells matching 1 condition.\n" +
                      "• =AVERAGEIFS(avg_range, range1, crit1, ...) — Average of cells matching multiple conditions.\n" +
                      "• =MEDIAN(num1, ...) — Middle value in a sorted dataset.\n" +
                      "• =MODE.SNGL(num1, ...) / =MODE.MULT(num1, ...) — Most frequently occurring number(s).\n" +
                      "• =TRIMMEAN(array, percent) — Mean after excluding extreme top/bottom outliers.\n" +
                      "• =GEOMEAN(num1, ...) / =HARMEAN(num1, ...) — Geometric mean / Harmonic mean.\n" +
                      "• =AVEDEV(num1, ...) — Average of absolute deviations from the mean.\n\n" +
                      "MIN, MAX, RANKING & PERCENTILES:\n" +
                      "• =MAX(num1, ...) / =MIN(num1, ...) — Largest / Smallest number.\n" +
                      "• =MAXA(val1, ...) / =MINA(val1, ...) — Max / Min including logical values and text.\n" +
                      "• =MAXIFS(max_range, range1, crit1, ...) / =MINIFS(min_range, range1, crit1, ...) — Max / Min matching conditions.\n" +
                      "• =LARGE(array, k) / =SMALL(array, k) — Returns the k-th largest or smallest value. Example: =LARGE(A1:A20, 2) gives 2nd highest.\n" +
                      "• =RANK.EQ(number, ref, [order]) — Rank of a number (ties get same rank).\n" +
                      "• =RANK.AVG(number, ref, [order]) — Rank of a number (ties get averaged rank).\n" +
                      "• =PERCENTILE.INC(array, k) / =PERCENTILE.EXC(array, k) — k-th percentile (inclusive 0..1 / exclusive 0..1).\n" +
                      "• =PERCENTRANK.INC(array, x) / =PERCENTRANK.EXC(array, x) — Percentage rank of a value in a dataset.\n" +
                      "• =QUARTILE.INC(array, quart) / =QUARTILE.EXC(array, quart) — Returns 1st, 2nd (median), or 3rd quartile.\n" +
                      "• =FREQUENCY(data_array, bins_array) — Counts how often values fall into numeric buckets/bins.",
                shortcut: "Use =COUNTIF(A:A, A2)>1 to instantly spot duplicate entries!"
            },
            {
                heading: "12. Statistical Functions — Variance, Regression, Forecasting & Distributions",
                text: "SPREAD, CORRELATION & LINEAR REGRESSION:\n" +
                      "• =STDEV.S(num1, ...) / =STDEV.P(num1, ...) — Sample / Population Standard Deviation.\n" +
                      "• =STDEVA(val1, ...) / =STDEVPA(val1, ...) — Standard deviation including text/logicals.\n" +
                      "• =VAR.S(num1, ...) / =VAR.P(num1, ...) — Sample / Population Variance.\n" +
                      "• =VARA(val1, ...) / =VARPA(val1, ...) — Variance including text/logicals.\n" +
                      "• =DEVSQ(num1, ...) — Sum of squares of deviations from the sample mean.\n" +
                      "• =CORREL(array1, array2) / =PEARSON(array1, array2) — Correlation coefficient (-1 to +1).\n" +
                      "• =COVARIANCE.P(arr1, arr2) / =COVARIANCE.S(arr1, arr2) — Population / Sample covariance.\n" +
                      "• =RSQ(known_y, known_x) — R-squared (coefficient of determination).\n" +
                      "• =SLOPE(known_y, known_x) / =INTERCEPT(known_y, known_x) / =STEYX(known_y, known_x) — Linear line slope, y-intercept, and standard error.\n" +
                      "• =LINEST(known_y, [known_x], [const], [stats]) / =LOGEST(...) — Full linear / exponential regression statistics.\n" +
                      "• =TREND(known_y, [known_x], [new_x], [const]) / =GROWTH(...) — Predicts values along linear / exponential curve.\n\n" +
                      "FORECASTING (TIME SERIES):\n" +
                      "• =FORECAST.LINEAR(x, known_y, known_x) — Predicts a future y-value using linear regression.\n" +
                      "• =FORECAST.ETS(target_date, values, timeline, [seasonality], ...) — Exponential Triple Smoothing forecast with seasonality.\n" +
                      "• =FORECAST.ETS.CONFINT(...) / =FORECAST.ETS.SEASONALITY(...) / =FORECAST.ETS.STAT(...) — ETS confidence interval, seasonal length, and stats.\n\n" +
                      "PROBABILITY DISTRIBUTIONS & HYPOTHESIS TESTS:\n" +
                      "• =NORM.DIST(x, mean, std, cum) / =NORM.INV(p, mean, std) — Normal distribution & inverse.\n" +
                      "• =NORM.S.DIST(z, cum) / =NORM.S.INV(p) — Standard normal distribution (mean 0, sd 1).\n" +
                      "• =STANDARDIZE(x, mean, std) — Returns Z-score.\n" +
                      "• =CONFIDENCE.NORM(alpha, std, size) / =CONFIDENCE.T(alpha, std, size) — Confidence interval margin.\n" +
                      "• =SKEW(num1, ...) / =SKEW.P(num1, ...) / =KURT(num1, ...) — Distribution skewness and kurtosis.\n" +
                      "• =PROB(x_range, prob_range, lower, [upper]) — Probability values lie between two limits.\n" +
                      "• =FISHER(x) / =FISHERINV(y) / =GAUSS(z) / =PHI(x) — Fisher transform and standard normal density/CDF helpers.\n" +
                      "• =BINOM.DIST(...) / =BINOM.DIST.RANGE(...) / =BINOM.INV(...) / =NEGBINOM.DIST(...) — Binomial distributions.\n" +
                      "• =HYPGEOM.DIST(...) / =POISSON.DIST(...) / =EXPON.DIST(...) / =WEIBULL.DIST(...) — Discrete & reliability distributions.\n" +
                      "• =BETA.DIST(...) / =BETA.INV(...) / =GAMMA(x) / =GAMMA.DIST(...) / =GAMMA.INV(...) / =GAMMALN(x) / =GAMMALN.PRECISE(x)\n" +
                      "• =LOGNORM.DIST(...) / =LOGNORM.INV(...) — Lognormal distribution.\n" +
                      "• =CHISQ.DIST(...) / =CHISQ.DIST.RT(...) / =CHISQ.INV(...) / =CHISQ.INV.RT(...) / =CHISQ.TEST(actual, expected) — Chi-square tests.\n" +
                      "• =T.DIST(...) / =T.DIST.2T(...) / =T.DIST.RT(...) / =T.INV(...) / =T.INV.2T(...) / =T.TEST(arr1, arr2, tails, type) — Student's t-tests.\n" +
                      "• =F.DIST(...) / =F.DIST.RT(...) / =F.INV(...) / =F.INV.RT(...) / =F.TEST(arr1, arr2) — F-distribution & variance test.\n" +
                      "• =Z.TEST(array, x, [sigma]) — One-tailed P-value of a Z-test.",
                shortcut: "Remember: Use .S for Sample data and .P for entire Population data"
            },
            {
                heading: "13. Financial Functions — Loans (EMI), Investments & Cash Flows",
                text: "LOANS & EMI CALCULATIONS:\n" +
                      "• =PMT(rate, nper, pv, [fv], [type]) — Calculates fixed monthly loan EMI. Example: =PMT(10%/12, 60, -500000)\n" +
                      "• =PPMT(rate, per, nper, pv, [fv], [type]) — Principal portion of a specific loan payment.\n" +
                      "• =IPMT(rate, per, nper, pv, [fv], [type]) — Interest portion of a specific loan payment.\n" +
                      "• =CUMIPMT(rate, nper, pv, start_period, end_period, type) — Total cumulative interest paid between two periods.\n" +
                      "• =CUMPRINC(rate, nper, pv, start_period, end_period, type) — Total cumulative principal paid between two periods.\n" +
                      "• =ISPMT(rate, per, nper, pv) — Interest paid on an even-principal loan.\n\n" +
                      "TIME VALUE OF MONEY & INVESTMENTS:\n" +
                      "• =PV(rate, nper, pmt, [fv], [type]) — Present Value of a loan or investment.\n" +
                      "• =FV(rate, nper, pmt, [pv], [type]) — Future Value of recurring SIP/FD investments. Example: =FV(12%/12, 120, -5000)\n" +
                      "• =FVSCHEDULE(principal, schedule) — Future value after applying a series of varying compound interest rates.\n" +
                      "• =NPER(rate, pmt, pv, [fv], [type]) — Total number of payment periods required.\n" +
                      "• =RATE(nper, pmt, pv, [fv], [type], [guess]) — Interest rate per period of an annuity.\n" +
                      "• =RRI(nper, pv, fv) — Equivalent CAGR / growth rate for an investment.\n" +
                      "• =PDURATION(rate, pv, fv) — Periods required for an investment to reach a target value.\n" +
                      "• =EFFECT(nominal_rate, npery) — Effective annual interest rate from compounding.\n" +
                      "• =NOMINAL(effect_rate, npery) — Nominal annual interest rate.\n\n" +
                      "PROJECT EVALUATION (CASH FLOWS):\n" +
                      "• =NPV(rate, val1, [val2], ...) — Net Present Value of periodic cash flows.\n" +
                      "• =XNPV(rate, values, dates) — Net Present Value for irregular cash flow dates.\n" +
                      "• =IRR(values, [guess]) — Internal Rate of Return for periodic cash flows.\n" +
                      "• =MIRR(values, finance_rate, reinvest_rate) — Modified IRR accounting for financing & reinvestment rates.\n" +
                      "• =XIRR(values, dates, [guess]) — Internal Rate of Return for irregular dates (best for SIP/stock portfolio returns).",
                shortcut: "For monthly EMI: divide annual rate by 12 and multiply years by 12!"
            },
            {
                heading: "14. Financial Functions — Depreciation, Bonds & Securities",
                text: "ASSET DEPRECIATION:\n" +
                      "• =SLN(cost, salvage, life) — Straight-line depreciation per period.\n" +
                      "• =SYD(cost, salvage, life, per) — Sum-of-years' digits depreciation.\n" +
                      "• =DB(cost, salvage, life, period, [month]) — Fixed-declining balance depreciation.\n" +
                      "• =DDB(cost, salvage, life, period, [factor]) — Double-declining balance depreciation.\n" +
                      "• =VDB(cost, salvage, life, start_period, end_period, [factor], [no_switch]) — Variable declining balance depreciation.\n" +
                      "• =AMORDEGRC(...) / =AMORLINC(...) — French accounting depreciation methods.\n\n" +
                      "BONDS, COUPONS & TREASURY BILLS:\n" +
                      "• =ACCRINT(...) / =ACCRINTM(...) — Accrued interest for periodic / maturity-paying securities.\n" +
                      "• =PRICE(...) / =PRICEDISC(...) / =PRICEMAT(...) — Price per $100 face value of standard, discounted, or maturity securities.\n" +
                      "• =YIELD(...) / =YIELDDISC(...) / =YIELDMAT(...) — Yield on periodic, discounted, or maturity securities.\n" +
                      "• =DURATION(...) / =MDURATION(...) — Macaulay duration / Modified Macauley duration of a bond.\n" +
                      "• =DISC(...) / =INTRATE(...) / =RECEIVED(...) — Discount rate, interest rate, and maturity payout of fully invested securities.\n" +
                      "• =COUPDAYBS(...) / =COUPDAYS(...) / =COUPDAYSNC(...) — Coupon period day counts.\n" +
                      "• =COUPNCD(...) / =COUPPCD(...) / =COUPNUM(...) — Next/previous coupon dates and remaining coupon count.\n" +
                      "• =ODDFPRICE(...) / =ODDFYIELD(...) / =ODDLPRICE(...) / =ODDLYIELD(...) — Price and yield for odd first/last coupon periods.\n" +
                      "• =TBILLEQ(settlement, maturity, discount) / =TBILLPRICE(...) / =TBILLYIELD(...) — Treasury bill bond-equivalent yield, price, and yield.\n" +
                      "• =DOLLARDE(fractional_dollar, fraction) / =DOLLARFR(decimal_dollar, fraction) — Converts fractional bond prices to/from decimals.",
                shortcut: "In financial formulas, money you pay out is negative (-) and money you receive is positive (+)"
            },
            {
                heading: "15. Information Functions (Inspecting Cell Types & Errors)",
                text: "IS-FUNCTIONS (Return TRUE or FALSE):\n" +
                      "• =ISBLANK(value) — TRUE if cell is completely empty.\n" +
                      "• =ISNUMBER(value) — TRUE if cell contains a number or date.\n" +
                      "• =ISTEXT(value) — TRUE if cell contains text.\n" +
                      "• =ISNONTEXT(value) — TRUE if cell is not text (includes blanks and numbers).\n" +
                      "• =ISLOGICAL(value) — TRUE if cell contains TRUE or FALSE.\n" +
                      "• =ISFORMULA(reference) — TRUE if cell contains a formula.\n" +
                      "• =ISERROR(value) — TRUE for ANY error (#N/A, #VALUE!, #REF!, #DIV/0!, #NUM!, #NAME?, #NULL!).\n" +
                      "• =ISERR(value) — TRUE for any error EXCEPT #N/A.\n" +
                      "• =ISNA(value) — TRUE specifically for #N/A error.\n" +
                      "• =ISREF(value) — TRUE if value is a valid cell reference.\n" +
                      "• =ISEVEN(number) / =ISODD(number) — TRUE if number is even / odd.\n\n" +
                      "METADATA & UTILITY FUNCTIONS:\n" +
                      "• =ERROR.TYPE(error_val) — Returns numeric ID of an error (1=#NULL!, 2=#DIV/0!, 3=#VALUE!, 4=#REF!, 5=#NAME?, 6=#NUM!, 7=#N/A).\n" +
                      "• =TYPE(value) — Returns data type code (1=Number, 2=Text, 4=Logical, 16=Error, 64=Array).\n" +
                      "• =N(value) — Converts value to a number (TRUE->1, text->0, dates->serial).\n" +
                      "• =NA() — Deliberately returns #N/A error (useful to skip blank points in charts).\n" +
                      "• =CELL(info_type, [reference]) — Returns cell metadata like \"filename\", \"address\", \"format\", \"width\".\n" +
                      "• =INFO(type_text) — Returns operating system, directory, or Excel version info.\n" +
                      "• =SHEET([value]) / =SHEETS([reference]) — Returns current sheet index number / total sheets in workbook.",
                shortcut: "Pair ISNUMBER with SEARCH to check if a cell contains a keyword: =ISNUMBER(SEARCH(\"Pass\", A1))"
            },
            {
                heading: "16. Database Functions (D-Functions)",
                text: "Database functions perform calculations on structured tables using a separate Criteria Range (supporting complex AND/OR rules).\n" +
                      "Syntax for all: =DFUNCTION(database, field, criteria)\n\n" +
                      "• =DSUM(database, field, criteria) — Sums numbers in a column matching the criteria table.\n" +
                      "• =DAVERAGE(database, field, criteria) — Averages numbers matching criteria.\n" +
                      "• =DCOUNT(database, field, criteria) — Counts cells with numbers matching criteria.\n" +
                      "• =DCOUNTA(database, field, criteria) — Counts non-blank cells matching criteria.\n" +
                      "• =DGET(database, field, criteria) — Extracts a single unique record matching criteria (errors if multiple match).\n" +
                      "• =DMAX(database, field, criteria) — Maximum value matching criteria.\n" +
                      "• =DMIN(database, field, criteria) — Minimum value matching criteria.\n" +
                      "• =DPRODUCT(database, field, criteria) — Multiplies values matching criteria.\n" +
                      "• =DSTDEV(database, field, criteria) / =DSTDEVP(...) — Sample / Population standard deviation of matching records.\n" +
                      "• =DVAR(database, field, criteria) / =DVARP(...) — Sample / Population variance of matching records.",
                shortcut: "Place multiple criteria on the same row for AND logic, or different rows for OR logic!"
            },
            {
                heading: "17. Engineering Functions (Units, Binary/Hex, Bitwise & Complex Numbers)",
                text: "UNIT CONVERSION:\n" +
                      "• =CONVERT(number, from_unit, to_unit) — Converts weight, distance, time, temperature, data, speed, pressure, etc. Example: =CONVERT(100, \"C\", \"F\") -> 212 | =CONVERT(5, \"km\", \"mi\")\n\n" +
                      "NUMBER BASE CONVERSIONS (Binary, Octal, Decimal, Hexadecimal):\n" +
                      "• =BIN2DEC(num) / =BIN2OCT(num, [places]) / =BIN2HEX(num, [places])\n" +
                      "• =DEC2BIN(num, [places]) / =DEC2OCT(num, [places]) / =DEC2HEX(num, [places])\n" +
                      "• =OCT2BIN(num, [places]) / =OCT2DEC(num) / =OCT2HEX(num, [places])\n" +
                      "• =HEX2BIN(num, [places]) / =HEX2DEC(num) / =HEX2OCT(num, [places])\n\n" +
                      "BITWISE, STEP, ERROR & BESSEL FUNCTIONS:\n" +
                      "• =BITAND(num1, num2) / =BITOR(num1, num2) / =BITXOR(num1, num2) — Bitwise logical operations.\n" +
                      "• =BITLSHIFT(num, shift) / =BITRSHIFT(num, shift) — Bitwise left / right shift.\n" +
                      "• =DELTA(num1, [num2]) — Returns 1 if two numbers are equal, else 0.\n" +
                      "• =GESTEP(number, [step]) — Returns 1 if number >= step, else 0.\n" +
                      "• =ERF(lower, [upper]) / =ERF.PRECISE(x) / =ERFC(x) / =ERFC.PRECISE(x) — Error & complementary error functions.\n" +
                      "• =BESSELI(x, n) / =BESSELJ(x, n) / =BESSELK(x, n) / =BESSELY(x, n) — Modified & standard Bessel functions.\n\n" +
                      "COMPLEX NUMBERS (a + bi):\n" +
                      "• =COMPLEX(real_num, i_num, [suffix]) — Creates a complex number string like \"3+4i\".\n" +
                      "• =IMREAL(inumber) / =IMAGINARY(inumber) — Extracts real / imaginary coefficient.\n" +
                      "• =IMABS(inumber) / =IMARGUMENT(inumber) / =IMCONJUGATE(inumber) — Modulus, angle (radians), and conjugate.\n" +
                      "• =IMSUM(...) / =IMSUB(in1, in2) / =IMPRODUCT(...) / =IMDIV(in1, in2) — Complex arithmetic.\n" +
                      "• =IMPOWER(in, n) / =IMSQRT(in) / =IMEXP(in) / =IMLN(in) / =IMLOG10(in) / =IMLOG2(in) — Complex powers & logs.\n" +
                      "• =IMSIN / =IMCOS / =IMTAN / =IMCSC / =IMSEC / =IMCOT / =IMSINH / =IMCOSH / =IMCSCH / =IMSECH — Complex trigonometry.",
                shortcut: "Try =CONVERT(10, \"kg\", \"lbm\") or =DEC2BIN(255) for instant engineering conversions"
            },
            {
                heading: "18. Cube & Web Functions",
                text: "CUBE FUNCTIONS (For Power Pivot / Data Model & OLAP Databases):\n" +
                      "• =CUBEVALUE(connection, [member_expr1], ...) — Pulls an aggregated value from the Data Model/OLAP cube.\n" +
                      "• =CUBEMEMBER(connection, member_expr, [caption]) — Fetches a specific member or tuple from a cube.\n" +
                      "• =CUBEMEMBERPROPERTY(connection, member_expr, property) — Returns a property of a cube member.\n" +
                      "• =CUBERANKEDMEMBER(connection, set_expr, rank, [caption]) — Returns the nth / top-ranked member in a set.\n" +
                      "• =CUBESET(connection, set_expr, [caption], [sort_order], [sort_by]) — Defines a calculated set of members.\n" +
                      "• =CUBESETCOUNT(set) — Returns total number of items in a cube set.\n" +
                      "• =CUBEKPIMEMBER(connection, kpi_name, kpi_property, [caption]) — Returns a Key Performance Indicator (KPI) property.\n\n" +
                      "WEB FUNCTIONS (Desktop Windows Excel):\n" +
                      "• =WEBSERVICE(url) — Fetches raw text/XML/JSON data from a web API URL.\n" +
                      "• =FILTERXML(xml, xpath) — Extracts specific elements from XML text using XPath queries.\n" +
                      "• =ENCODEURL(text) — Converts text into URL-safe percent-encoded strings (spaces become %20).",
                shortcut: "In a Data Model PivotTable, go to PivotTable Analyze > OLAP Tools > Convert to Formulas to see CUBE formulas automatically!"
            },
            {
                heading: "19. Compatibility, Legacy & Double-Byte (DBCS) Functions",
                text: "Excel retains older function names so workbooks created in Excel 2007 or earlier continue to work. Prefer their modern dot-version equivalents (shown in brackets) for new sheets:\n\n" +
                      "COMPATIBILITY STATISTICAL & MATH FUNCTIONS:\n" +
                      "• =STDEV / =STDEVP -> Use STDEV.S / STDEV.P\n" +
                      "• =VAR / =VARP -> Use VAR.S / VAR.P\n" +
                      "• =RANK -> Use RANK.EQ or RANK.AVG\n" +
                      "• =MODE -> Use MODE.SNGL or MODE.MULT\n" +
                      "• =PERCENTILE / =PERCENTRANK / =QUARTILE -> Use .INC or .EXC versions\n" +
                      "• =CEILING / =FLOOR -> Use CEILING.MATH / FLOOR.MATH\n" +
                      "• =FORECAST -> Use FORECAST.LINEAR\n" +
                      "• =COVAR -> Use COVARIANCE.P\n" +
                      "• =CONFIDENCE -> Use CONFIDENCE.NORM\n" +
                      "• =NORMDIST / =NORMINV / =NORMSDIST / =NORMSINV -> Use NORM.DIST / NORM.INV / NORM.S.DIST / NORM.S.INV\n" +
                      "• =BINOMDIST / =CRITBINOM / =NEGBINOMDIST -> Use BINOM.DIST / BINOM.INV / NEGBINOM.DIST\n" +
                      "• =BETADIST / =BETAINV / =GAMMADIST / =GAMMAINV -> Use BETA.DIST / BETA.INV / GAMMA.DIST / GAMMA.INV\n" +
                      "• =CHIDIST / =CHIINV / =CHITEST -> Use CHISQ.DIST.RT / CHISQ.INV.RT / CHISQ.TEST\n" +
                      "• =FDIST / =FINV / =FTEST -> Use F.DIST.RT / F.INV.RT / F.TEST\n" +
                      "• =TDIST / =TINV / =TTEST / =ZTEST -> Use T.DIST / T.INV.2T / T.TEST / Z.TEST\n" +
                      "• =EXPONDIST / =HYPGEOMDIST / =LOGINV / =LOGNORMDIST / =POISSON / =WEIBULL -> Use dot (.DIST / .INV) versions\n\n" +
                      "DOUBLE-BYTE CHARACTER SET (DBCS) TEXT FUNCTIONS (For Japanese/Chinese/Korean):\n" +
                      "• =LEFTB / =RIGHTB / =MIDB / =LENB / =FINDB / =SEARCHB / =REPLACEB — Byte-count equivalents of LEFT, RIGHT, MID, LEN, FIND, SEARCH, and REPLACE.",
                shortcut: "Look for the yellow warning triangle icon next to legacy functions in Excel's autocomplete list"
            }
        ]
    },
    {
        id: "chapter19",
        title: "Chapter 19: Deep Mode (Interactive Excel Labs)",
        isDeepMode: true,
        topics: [
            {
                heading: "Interactive Step-by-Step MS Excel Course (8 Modules • 28 Lessons)",
                text: "Practice Excel ranges, $ references, formulas, VLOOKUP/XLOOKUP, tables, conditional formatting, charts, and PivotTables with outputs and quizzes.",
                shortcut: "Alt + = (AutoSum) | F4 (Lock $) | Ctrl + T (Table) | Alt + N, V (PivotTable)",
                imgSrc: "images/ex-15-autosum.jpg"
            }
        ]
    }
];
