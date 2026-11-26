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
        title: "Chapter 18: Complete MS Excel Formulas Encyclopedia",
        isFormulaGuide: true,
        topics: [
            {
                heading: "1. Math & Trigonometry Functions (65 Functions)",
                text: "Core arithmetic, rounding, conditional totals, matrix math, random numbers, and trigonometry.",
                shortcut: "Alt + = inserts AutoSum | Shift + F3 opens Insert Function",
                formulas: [
                    ["SUM", "=SUM(num1, [num2], ...)", "Adds all numbers in a range.", "=SUM(A1:A10)"],
                    ["SUMIF", "=SUMIF(range, criteria, [sum_range])", "Adds cells matching one condition.", "=SUMIF(A1:A10, \">50\")"],
                    ["SUMIFS", "=SUMIFS(sum_range, crit_range1, crit1, ...)", "Adds cells matching multiple conditions.", "=SUMIFS(C1:C10, A1:A10, \"8th\", B1:B10, \"Pass\")"],
                    ["SUMPRODUCT", "=SUMPRODUCT(array1, [array2], ...)", "Multiplies corresponding items and sums the results.", "=SUMPRODUCT(A1:A5, B1:B5)"],
                    ["SUMSQ", "=SUMSQ(num1, [num2], ...)", "Returns the sum of squares of arguments.", "=SUMSQ(3, 4) → 25"],
                    ["SUMX2MY2", "=SUMX2MY2(array_x, array_y)", "Sum of difference of squares of two arrays.", "=SUMX2MY2(A1:A3, B1:B3)"],
                    ["SUMX2PY2", "=SUMX2PY2(array_x, array_y)", "Sum of sum of squares of two arrays.", "=SUMX2PY2(A1:A3, B1:B3)"],
                    ["SUMXMY2", "=SUMXMY2(array_x, array_y)", "Sum of squares of differences of two arrays.", "=SUMXMY2(A1:A3, B1:B3)"],
                    ["PRODUCT", "=PRODUCT(num1, [num2], ...)", "Multiplies all given numbers together.", "=PRODUCT(A1:A4)"],
                    ["QUOTIENT", "=QUOTIENT(numerator, denominator)", "Returns integer portion of a division.", "=QUOTIENT(17, 5) → 3"],
                    ["MOD", "=MOD(number, divisor)", "Returns remainder after division.", "=MOD(17, 5) → 2"],
                    ["ABS", "=ABS(number)", "Returns absolute (positive) value.", "=ABS(-25) → 25"],
                    ["SIGN", "=SIGN(number)", "Returns 1 (positive), 0, or -1 (negative).", "=SIGN(-8) → -1"],
                    ["ROUND", "=ROUND(number, num_digits)", "Rounds to specified decimal places.", "=ROUND(3.14159, 2) → 3.14"],
                    ["ROUNDUP", "=ROUNDUP(number, num_digits)", "Rounds away from zero.", "=ROUNDUP(3.11, 1) → 3.2"],
                    ["ROUNDDOWN", "=ROUNDDOWN(number, num_digits)", "Rounds toward zero.", "=ROUNDDOWN(3.99, 1) → 3.9"],
                    ["MROUND", "=MROUND(number, multiple)", "Rounds to the nearest specified multiple.", "=MROUND(17, 5) → 15"],
                    ["INT", "=INT(number)", "Rounds down to nearest integer.", "=INT(8.9) → 8"],
                    ["TRUNC", "=TRUNC(number, [num_digits])", "Cuts off fractional part without rounding.", "=TRUNC(8.99, 1) → 8.9"],
                    ["CEILING.MATH", "=CEILING.MATH(number, [significance], [mode])", "Rounds up to nearest multiple.", "=CEILING.MATH(24.3, 5) → 25"],
                    ["FLOOR.MATH", "=FLOOR.MATH(number, [significance], [mode])", "Rounds down to nearest multiple.", "=FLOOR.MATH(24.3, 5) → 20"],
                    ["ISO.CEILING", "=ISO.CEILING(number, [significance])", "Rounds up regardless of sign.", "=ISO.CEILING(-4.3, 1) → -4"],
                    ["EVEN", "=EVEN(number)", "Rounds up to the nearest even integer.", "=EVEN(3) → 4"],
                    ["ODD", "=ODD(number)", "Rounds up to the nearest odd integer.", "=ODD(2) → 3"],
                    ["POWER", "=POWER(number, power)", "Raises a number to a power.", "=POWER(2, 3) → 8"],
                    ["SQRT", "=SQRT(number)", "Returns positive square root.", "=SQRT(64) → 8"],
                    ["SQRTPI", "=SQRTPI(number)", "Returns square root of (number × π).", "=SQRTPI(2) → 2.5066"],
                    ["EXP", "=EXP(number)", "Returns e raised to a power.", "=EXP(1) → 2.7183"],
                    ["LN", "=LN(number)", "Returns natural logarithm (base e).", "=LN(2.7183) → 1"],
                    ["LOG", "=LOG(number, [base])", "Returns logarithm to specified base.", "=LOG(8, 2) → 3"],
                    ["LOG10", "=LOG10(number)", "Returns base-10 logarithm.", "=LOG10(1000) → 3"],
                    ["PI", "=PI()", "Returns value of Pi (3.14159265...).", "=PI()*A1^2"],
                    ["RAND", "=RAND()", "Random decimal between 0 and 1.", "=RAND()"],
                    ["RANDBETWEEN", "=RANDBETWEEN(bottom, top)", "Random integer between two numbers.", "=RANDBETWEEN(1, 100)"],
                    ["RANDARRAY", "=RANDARRAY([rows],[cols],[min],[max],[int])", "Generates an array of random numbers (365).", "=RANDARRAY(5, 1, 1, 50, TRUE)"],
                    ["SEQUENCE", "=SEQUENCE(rows, [cols], [start], [step])", "Generates a sequence of numbers (365).", "=SEQUENCE(10, 1, 1, 1)"],
                    ["SUBTOTAL", "=SUBTOTAL(func_num, ref1, ...)", "Calculates subtotal ignoring filtered/hidden rows.", "=SUBTOTAL(9, A2:A50)"],
                    ["AGGREGATE", "=AGGREGATE(func_num, options, ref1, ...)", "Aggregates while optionally ignoring errors/hidden rows.", "=AGGREGATE(9, 6, A1:A20)"],
                    ["FACT", "=FACT(number)", "Returns factorial of a number (n!).", "=FACT(5) → 120"],
                    ["FACTDOUBLE", "=FACTDOUBLE(number)", "Returns double factorial (n!!).", "=FACTDOUBLE(6) → 48"],
                    ["COMBIN", "=COMBIN(number, number_chosen)", "Combinations without repetition.", "=COMBIN(8, 2) → 28"],
                    ["COMBINA", "=COMBINA(number, number_chosen)", "Combinations with repetition.", "=COMBINA(4, 3) → 20"],
                    ["MULTINOMIAL", "=MULTINOMIAL(num1, [num2], ...)", "Multinomial of a set of numbers.", "=MULTINOMIAL(2, 3, 4) → 1260"],
                    ["GCD", "=GCD(num1, [num2], ...)", "Greatest common divisor.", "=GCD(24, 36) → 12"],
                    ["LCM", "=LCM(num1, [num2], ...)", "Least common multiple.", "=LCM(6, 8) → 24"],
                    ["ROMAN", "=ROMAN(number, [form])", "Converts Arabic number to Roman text.", "=ROMAN(2026) → MMXXVI"],
                    ["ARABIC", "=ARABIC(text)", "Converts Roman numeral to Arabic number.", "=ARABIC(\"MCM\") → 1900"],
                    ["BASE", "=BASE(number, radix, [min_length])", "Converts decimal to text in another base.", "=BASE(255, 16) → FF"],
                    ["DECIMAL", "=DECIMAL(text, radix)", "Converts text in given base to decimal.", "=DECIMAL(\"FF\", 16) → 255"],
                    ["RADIANS", "=RADIANS(angle)", "Converts degrees to radians.", "=RADIANS(180) → 3.1416"],
                    ["DEGREES", "=DEGREES(angle)", "Converts radians to degrees.", "=DEGREES(PI()) → 180"],
                    ["SIN / COS / TAN", "=SIN(rad) | =COS(rad) | =TAN(rad)", "Sine, Cosine, and Tangent of angle in radians.", "=SIN(RADIANS(30)) → 0.5"],
                    ["ASIN / ACOS / ATAN", "=ASIN(n) | =ACOS(n) | =ATAN(n)", "Inverse sine, cosine, and tangent.", "=DEGREES(ASIN(0.5)) → 30"],
                    ["ATAN2", "=ATAN2(x_num, y_num)", "Arctangent from x and y coordinates.", "=ATAN2(1, 1) → 0.7854"],
                    ["SINH / COSH / TANH", "=SINH(n) | =COSH(n) | =TANH(n)", "Hyperbolic sine, cosine, and tangent.", "=SINH(1) → 1.1752"],
                    ["ASINH / ACOSH / ATANH", "=ASINH(n) | =ACOSH(n) | =ATANH(n)", "Inverse hyperbolic trig functions.", "=ASINH(1) → 0.8814"],
                    ["CSC / SEC / COT", "=CSC(rad) | =SEC(rad) | =COT(rad)", "Cosecant, secant, and cotangent.", "=SEC(0) → 1"],
                    ["CSCH / SECH / COTH / ACOT", "=CSCH(n) | =SECH(n) | =COTH(n) | =ACOT(n)", "Hyperbolic cosecant/secant/cotangent & arccotangent.", "=ACOT(1) → 0.7854"],
                    ["SERIESSUM", "=SERIESSUM(x, n, m, coefficients)", "Sum of a power series.", "=SERIESSUM(A1, 0, 1, B1:B4)"],
                    ["MMULT", "=MMULT(array1, array2)", "Matrix product of two arrays.", "=MMULT(A1:B2, C1:D2)"],
                    ["MDETERM", "=MDETERM(array)", "Matrix determinant of a square array.", "=MDETERM(A1:B2)"],
                    ["MINVERSE", "=MINVERSE(array)", "Inverse matrix of a square array.", "=MINVERSE(A1:B2)"],
                    ["MUNIT", "=MUNIT(dimension)", "Returns identity matrix of given size.", "=MUNIT(3)"]
                ]
            },
            {
                heading: "2. Logical & LAMBDA Functions (19 Functions)",
                text: "Make decisions, handle formula errors gracefully, and build reusable custom functions without VBA.",
                shortcut: "Use IFERROR around VLOOKUP to avoid ugly #N/A errors",
                formulas: [
                    ["IF", "=IF(logical_test, val_true, [val_false])", "Checks a condition and returns one of two values.", "=IF(A1>=33, \"Pass\", \"Fail\")"],
                    ["IFS", "=IFS(test1, val1, [test2, val2], ...)", "Checks multiple conditions in order without nesting.", "=IFS(A1>=90,\"A\", A1>=75,\"B\", TRUE,\"C\")"],
                    ["IFERROR", "=IFERROR(value, value_if_error)", "Returns fallback value if formula produces any error.", "=IFERROR(A1/B1, 0)"],
                    ["IFNA", "=IFNA(value, value_if_na)", "Returns fallback value specifically for #N/A errors.", "=IFNA(VLOOKUP(A1,D:E,2,0), \"Not Found\")"],
                    ["AND", "=AND(logical1, [logical2], ...)", "Returns TRUE only if ALL conditions are TRUE.", "=AND(A1>=40, B1>=40)"],
                    ["OR", "=OR(logical1, [logical2], ...)", "Returns TRUE if AT LEAST ONE condition is TRUE.", "=OR(A1=\"Admin\", A1=\"Teacher\")"],
                    ["NOT", "=NOT(logical)", "Reverses TRUE to FALSE and FALSE to TRUE.", "=NOT(A1=0)"],
                    ["XOR", "=XOR(logical1, [logical2], ...)", "Exclusive OR: TRUE if an odd number of inputs are TRUE.", "=XOR(A1>0, B1>0)"],
                    ["SWITCH", "=SWITCH(expr, val1, res1, ..., [default])", "Matches expression against a list of exact values.", "=SWITCH(A1, 1,\"Mon\", 2,\"Tue\", \"Other\")"],
                    ["TRUE / FALSE", "=TRUE() | =FALSE()", "Returns logical constant TRUE or FALSE.", "=TRUE()"],
                    ["LET", "=LET(name1, val1, calculation)", "Assigns variable names inside a formula for speed/clarity.", "=LET(x, A1*2, x + 10)"],
                    ["LAMBDA", "=LAMBDA([param1, ...], calculation)", "Creates reusable custom Excel functions (365).", "=LAMBDA(x, y, x*y)(5, 4) → 20"],
                    ["MAP", "=MAP(array1, lambda)", "Applies a LAMBDA to every value in an array.", "=MAP(A1:A5, LAMBDA(x, x^2))"],
                    ["REDUCE", "=REDUCE(initial_val, array, lambda)", "Reduces an array to one accumulated value.", "=REDUCE(0, A1:A5, LAMBDA(a,b, a+b))"],
                    ["SCAN", "=SCAN(initial_val, array, lambda)", "Returns running intermediate values (e.g., running total).", "=SCAN(0, A1:A5, LAMBDA(a,b, a+b))"],
                    ["MAKEARRAY", "=MAKEARRAY(rows, cols, lambda)", "Generates a calculated array of given dimensions.", "=MAKEARRAY(3, 3, LAMBDA(r,c, r*c))"],
                    ["BYROW", "=BYROW(array, lambda)", "Applies a LAMBDA to each row of a range.", "=BYROW(A1:C5, LAMBDA(r, MAX(r)))"],
                    ["BYCOL", "=BYCOL(array, lambda)", "Applies a LAMBDA to each column of a range.", "=BYCOL(A1:C5, LAMBDA(c, SUM(c)))"],
                    ["ISOMITTED", "=ISOMITTED(argument)", "Checks if an optional LAMBDA argument was omitted.", "=LAMBDA(x, IF(ISOMITTED(x), 0, x))"]
                ]
            },
            {
                heading: "3. Text & String Functions (36 Functions)",
                text: "Clean messy data, combine names, extract substrings, format numbers as text, and match patterns with RegEx.",
                shortcut: "Use & as a quick shortcut to join text, e.g. =A1&\" \"&B1",
                formulas: [
                    ["CONCAT", "=CONCAT(text1, [text2], ...)", "Joins multiple text strings or ranges together.", "=CONCAT(A1, \" \", B1)"],
                    ["CONCATENATE", "=CONCATENATE(text1, [text2], ...)", "Legacy function to join individual text strings.", "=CONCATENATE(A1, \" \", B1)"],
                    ["TEXTJOIN", "=TEXTJOIN(delim, ignore_empty, text1, ...)", "Joins range with a delimiter, optionally skipping blanks.", "=TEXTJOIN(\", \", TRUE, A1:A5)"],
                    ["LEFT", "=LEFT(text, [num_chars])", "Extracts characters from the start (left).", "=LEFT(\"Excel\", 2) → \"Ex\""],
                    ["RIGHT", "=RIGHT(text, [num_chars])", "Extracts characters from the end (right).", "=RIGHT(\"Excel\", 3) → \"cel\""],
                    ["MID", "=MID(text, start_num, num_chars)", "Extracts characters from the middle.", "=MID(\"Excellent\", 3, 4) → \"cell\""],
                    ["LEN", "=LEN(text)", "Counts total characters including spaces.", "=LEN(\"Excel 365\") → 9"],
                    ["FIND", "=FIND(find_text, within_text, [start])", "Finds position of text (case-sensitive).", "=FIND(\"E\", \"Excel\") → 1"],
                    ["SEARCH", "=SEARCH(find_text, within_text, [start])", "Finds position of text (case-insensitive, supports wildcards).", "=SEARCH(\"cel\", \"Excel\") → 3"],
                    ["REPLACE", "=REPLACE(old, start_num, num_chars, new)", "Replaces characters by position.", "=REPLACE(\"2025\", 4, 1, \"6\") → \"2026\""],
                    ["SUBSTITUTE", "=SUBSTITUTE(text, old, new, [instance])", "Replaces specific matching text.", "=SUBSTITUTE(A1, \"-\", \"/\")"],
                    ["TRIM", "=TRIM(text)", "Removes extra leading, trailing, and double spaces.", "=TRIM(\"  Rahul   Sharma  \")"],
                    ["CLEAN", "=CLEAN(text)", "Removes non-printable ASCII characters.", "=CLEAN(A1)"],
                    ["LOWER", "=LOWER(text)", "Converts all letters to lowercase.", "=LOWER(\"EXCEL\") → \"excel\""],
                    ["UPPER", "=UPPER(text)", "Converts all letters to UPPERCASE.", "=UPPER(\"excel\") → \"EXCEL\""],
                    ["PROPER", "=PROPER(text)", "Capitalizes the First Letter of Each Word.", "=PROPER(\"rahul sharma\") → \"Rahul Sharma\""],
                    ["EXACT", "=EXACT(text1, text2)", "Case-sensitive comparison of two strings.", "=EXACT(\"ABC\", \"abc\") → FALSE"],
                    ["TEXT", "=TEXT(value, format_text)", "Formats a number or date as custom text.", "=TEXT(TODAY(), \"dd-mmm-yyyy\")"],
                    ["VALUE", "=VALUE(text)", "Converts numeric text string to an actual number.", "=VALUE(\"₹500\") → 500"],
                    ["NUMBERVALUE", "=NUMBERVALUE(text, [dec_sep], [grp_sep])", "Converts locale-specific numeric text to number.", "=NUMBERVALUE(\"1.250,50\", \",\", \".\")"],
                    ["VALUETOTEXT", "=VALUETOTEXT(value, [format])", "Returns text representation of any value.", "=VALUETOTEXT(A1, 0)"],
                    ["ARRAYTOTEXT", "=ARRAYTOTEXT(array, [format])", "Converts an entire array into a text string.", "=ARRAYTOTEXT(A1:C1)"],
                    ["CHAR", "=CHAR(number)", "Returns character for ASCII code (1–255).", "=CHAR(10) (Line break)"],
                    ["CODE", "=CODE(text)", "Returns ASCII code of the first character.", "=CODE(\"A\") → 65"],
                    ["UNICHAR", "=UNICHAR(number)", "Returns Unicode character for given code point.", "=UNICHAR(8377) → \"₹\""],
                    ["UNICODE", "=UNICODE(text)", "Returns Unicode code point of first character.", "=UNICODE(\"₹\") → 8377"],
                    ["REPT", "=REPT(text, number_times)", "Repeats text a specified number of times.", "=REPT(\"★\", 5) → \"★★★★★\""],
                    ["T", "=T(value)", "Returns text if value is text, otherwise empty string.", "=T(A1)"],
                    ["DOLLAR", "=DOLLAR(number, [decimals])", "Formats number as currency text.", "=DOLLAR(1234.5, 2) → \"$1,234.50\""],
                    ["FIXED", "=FIXED(number, [decimals], [no_commas])", "Rounds and formats number as text with commas.", "=FIXED(1234.567, 1) → \"1,234.6\""],
                    ["TEXTBEFORE", "=TEXTBEFORE(text, delim, [inst], ...)", "Extracts text before a delimiter (365).", "=TEXTBEFORE(\"a@b.com\", \"@\") → \"a\""],
                    ["TEXTAFTER", "=TEXTAFTER(text, delim, [inst], ...)", "Extracts text after a delimiter (365).", "=TEXTAFTER(\"a@b.com\", \"@\") → \"b.com\""],
                    ["TEXTSPLIT", "=TEXTSPLIT(text, col_delim, [row_delim])", "Splits text into cells by delimiter (365).", "=TEXTSPLIT(\"A,B,C\", \",\")"],
                    ["REGEXTEST", "=REGEXTEST(text, pattern, [case_sens])", "Checks if text matches a Regular Expression (365).", "=REGEXTEST(A1, \"^[0-9]{10}$\")"],
                    ["REGEXEXTRACT", "=REGEXEXTRACT(text, pattern, [mode])", "Extracts RegEx matches from text (365).", "=REGEXEXTRACT(A1, \"[0-9]+\")"],
                    ["REGEXREPLACE", "=REGEXREPLACE(text, pattern, replacement)", "Replaces RegEx pattern matches in text (365).", "=REGEXREPLACE(A1, \"\\s+\", \" \")"],
                    ["ASC / DBCS / BAHTTEXT / PHONETIC", "=BAHTTEXT(num) | =PHONETIC(ref)", "Specialized Asian language & Thai currency text functions.", "=BAHTTEXT(100)"]
                ]
            },
            {
                heading: "4. Lookup, Reference & Dynamic Array Functions (40 Functions)",
                text: "Search giant tables, link data across sheets, reshape arrays dynamically, and build automated dashboards.",
                shortcut: "Press F4 while selecting a lookup table to lock it with $ signs",
                formulas: [
                    ["VLOOKUP", "=VLOOKUP(val, table, col_idx, [range_lookup])", "Searches first column vertically and returns value from right.", "=VLOOKUP(101, A2:D50, 3, FALSE)"],
                    ["HLOOKUP", "=HLOOKUP(val, table, row_idx, [range_lookup])", "Searches top row horizontally and returns value below.", "=HLOOKUP(\"Q1\", A1:E10, 4, FALSE)"],
                    ["XLOOKUP", "=XLOOKUP(val, lookup_arr, return_arr, [not_found])", "Modern all-direction lookup replacing VLOOKUP/HLOOKUP.", "=XLOOKUP(101, A2:A50, C2:C50, \"Missing\")"],
                    ["XMATCH", "=XMATCH(val, lookup_arr, [match_mode], [search])", "Returns relative position of an item (modern MATCH).", "=XMATCH(\"Rahul\", A2:A50)"],
                    ["LOOKUP", "=LOOKUP(val, lookup_vec, [result_vec])", "Legacy vector/array lookup (requires sorted data).", "=LOOKUP(85, {0,50,80}, {\"F\",\"P\",\"A\"})"],
                    ["INDEX", "=INDEX(array, row_num, [col_num])", "Returns value at given row and column intersection.", "=INDEX(A1:C10, 4, 2)"],
                    ["MATCH", "=MATCH(val, lookup_arr, [match_type])", "Returns position of item (0 = exact match).", "=MATCH(\"Math\", A1:E1, 0)"],
                    ["OFFSET", "=OFFSET(ref, rows, cols, [height], [width])", "Returns a range shifted by given rows/columns.", "=OFFSET(A1, 2, 1)"],
                    ["INDIRECT", "=INDIRECT(ref_text, [a1])", "Converts a text string into a live cell reference.", "=INDIRECT(\"Sheet2!A\" & B1)"],
                    ["CHOOSE", "=CHOOSE(index_num, val1, [val2], ...)", "Picks a value from a list by index number.", "=CHOOSE(2, \"Low\", \"Med\", \"High\")"],
                    ["ROW / ROWS", "=ROW([ref]) | =ROWS(array)", "Returns row number of a cell / total rows in range.", "=ROWS(A1:A50) → 50"],
                    ["COLUMN / COLUMNS", "=COLUMN([ref]) | =COLUMNS(array)", "Returns column number / total columns in range.", "=COLUMNS(A1:F1) → 6"],
                    ["ADDRESS", "=ADDRESS(row_num, col_num, [abs_num])", "Creates a cell address as text.", "=ADDRESS(2, 3) → \"$C$2\""],
                    ["AREAS", "=AREAS(reference)", "Counts number of separate areas in a reference.", "=AREAS((A1:B2, D4:E5)) → 2"],
                    ["HYPERLINK", "=HYPERLINK(link_location, [friendly_name])", "Creates a clickable link to a web page or sheet.", "=HYPERLINK(\"https://excel.com\", \"Open\")"],
                    ["TRANSPOSE", "=TRANSPOSE(array)", "Flips rows into columns and columns into rows.", "=TRANSPOSE(A1:D2)"],
                    ["FORMULATEXT", "=FORMULATEXT(reference)", "Displays the formula inside another cell as text.", "=FORMULATEXT(C5)"],
                    ["GETPIVOTDATA", "=GETPIVOTDATA(data_field, pivot_table, ...)", "Extracts specific summary data from a PivotTable.", "=GETPIVOTDATA(\"Sales\", $A$3, \"Class\", \"8th\")"],
                    ["RTD", "=RTD(progID, server, topic1, ...)", "Retrieves real-time data from a COM automation server.", "=RTD(\"my.feed\",, \"AAPL\")"],
                    ["FILTER", "=FILTER(array, include, [if_empty])", "Dynamically filters a range based on criteria (365).", "=FILTER(A2:C50, B2:B50=\"Pass\", \"None\")"],
                    ["SORT", "=SORT(array, [sort_idx], [order], [by_col])", "Dynamically sorts a range (1=Asc, -1=Desc) (365).", "=SORT(A2:C50, 3, -1)"],
                    ["SORTBY", "=SORTBY(array, by_array1, [order1], ...)", "Sorts a range based on values in another range (365).", "=SORTBY(A2:B50, B2:B50, -1)"],
                    ["UNIQUE", "=UNIQUE(array, [by_col], [exactly_once])", "Extracts distinct/unique values from a list (365).", "=UNIQUE(A2:A100)"],
                    ["CHOOSECOLS", "=CHOOSECOLS(array, col_num1, ...)", "Extracts specific columns from an array (365).", "=CHOOSECOLS(A1:E10, 1, 3, 5)"],
                    ["CHOOSEROWS", "=CHOOSEROWS(array, row_num1, ...)", "Extracts specific rows from an array (365).", "=CHOOSEROWS(A1:E10, 1, -1)"],
                    ["TAKE", "=TAKE(array, rows, [cols])", "Keeps first or last N rows/columns (365).", "=TAKE(A2:C50, 5)"],
                    ["DROP", "=DROP(array, rows, [cols])", "Removes first or last N rows/columns (365).", "=DROP(A1:C50, 1)"],
                    ["EXPAND", "=EXPAND(array, rows, [cols], [pad_with])", "Expands an array to specified dimensions (365).", "=EXPAND(A1:B2, 4, 4, \"-\")"],
                    ["VSTACK", "=VSTACK(array1, [array2], ...)", "Stacks multiple ranges vertically into one list (365).", "=VSTACK(Sheet1!A2:C10, Sheet2!A2:C10)"],
                    ["HSTACK", "=HSTACK(array1, [array2], ...)", "Appends multiple ranges side-by-side horizontally (365).", "=HSTACK(A1:B10, D1:E10)"],
                    ["TOCOL / TOROW", "=TOCOL(array, [ignore]) | =TOROW(array)", "Flattens a 2D table into a single column or row (365).", "=TOCOL(A1:C5, 1)"],
                    ["WRAPCOLS / WRAPROWS", "=WRAPROWS(vector, wrap_count, [pad])", "Wraps a 1D list into a 2D table (365).", "=WRAPROWS(A1:A12, 3)"],
                    ["GROUPBY", "=GROUPBY(row_fields, values, function, ...)", "Formula-based PivotTable grouping by rows (365).", "=GROUPBY(A2:A50, C2:C50, SUM)"],
                    ["PIVOTBY", "=PIVOTBY(row_flds, col_flds, vals, func)", "Formula-based 2D PivotTable (365).", "=PIVOTBY(A2:A50, B2:B50, C2:C50, SUM)"],
                    ["PERCENTOF", "=PERCENTOF(data_subset, data_all)", "Returns percentage a subset represents of total (365).", "=PERCENTOF(A1:A5, A1:A20)"],
                    ["IMAGE", "=IMAGE(source, [alt_text], [sizing])", "Inserts an image directly inside a cell from URL (365).", "=IMAGE(\"https://site.com/logo.png\")"],
                    ["STOCKHISTORY", "=STOCKHISTORY(stock, start, [end], [int])", "Fetches historical stock/currency prices (365).", "=STOCKHISTORY(\"MSFT\", \"2025-01-01\")"],
                    ["TRANSLATE / DETECTLANGUAGE", "=TRANSLATE(text, [src], [target])", "Translates or detects text language (365).", "=TRANSLATE(\"Hello\", \"en\", \"hi\")"]
                ]
            },
            {
                heading: "5. Date & Time Functions (25 Functions)",
                text: "Calculate ages, working days, due dates, attendance durations, and financial calendar intervals.",
                shortcut: "Ctrl + ; inserts Today's Date | Ctrl + Shift + ; inserts Current Time",
                formulas: [
                    ["TODAY", "=TODAY()", "Returns current system date (updates automatically).", "=TODAY()"],
                    ["NOW", "=NOW()", "Returns current date and time.", "=NOW()"],
                    ["DATE", "=DATE(year, month, day)", "Creates a valid Excel date from year, month, day.", "=DATE(2026, 11, 27)"],
                    ["DATEVALUE", "=DATEVALUE(date_text)", "Converts date stored as text to an Excel date.", "=DATEVALUE(\"27-Nov-2026\")"],
                    ["TIME", "=TIME(hour, minute, second)", "Creates a valid Excel time from hour, min, sec.", "=TIME(14, 30, 0) → 2:30 PM"],
                    ["TIMEVALUE", "=TIMEVALUE(time_text)", "Converts time text string to decimal time.", "=TIMEVALUE(\"6:00 PM\") → 0.75"],
                    ["YEAR", "=YEAR(serial_number)", "Extracts the 4-digit year from a date.", "=YEAR(A1) → 2026"],
                    ["MONTH", "=MONTH(serial_number)", "Extracts month number (1–12).", "=MONTH(A1) → 11"],
                    ["DAY", "=DAY(serial_number)", "Extracts day of month (1–31).", "=DAY(A1) → 27"],
                    ["HOUR", "=HOUR(serial_number)", "Extracts hour (0–23) from a time.", "=HOUR(NOW())"],
                    ["MINUTE", "=MINUTE(serial_number)", "Extracts minute (0–59) from a time.", "=MINUTE(NOW())"],
                    ["SECOND", "=SECOND(serial_number)", "Extracts second (0–59) from a time.", "=SECOND(NOW())"],
                    ["WEEKDAY", "=WEEKDAY(serial_num, [return_type])", "Returns day of week as number (1=Sun..7=Sat).", "=WEEKDAY(TODAY(), 2)"],
                    ["WEEKNUM", "=WEEKNUM(serial_num, [return_type])", "Returns week number of the year (1–53).", "=WEEKNUM(TODAY())"],
                    ["ISOWEEKNUM", "=ISOWEEKNUM(date)", "Returns ISO-8601 week number of the year.", "=ISOWEEKNUM(TODAY())"],
                    ["EDATE", "=EDATE(start_date, months)", "Adds or subtracts exact months from a date.", "=EDATE(A1, 6)"],
                    ["EOMONTH", "=EOMONTH(start_date, months)", "Returns the last day of the month N months away.", "=EOMONTH(TODAY(), 0)"],
                    ["DATEDIF", "=DATEDIF(start_date, end_date, unit)", "Difference in years (\"Y\"), months (\"M\"), or days (\"D\").", "=DATEDIF(A1, TODAY(), \"Y\")"],
                    ["DAYS", "=DAYS(end_date, start_date)", "Returns exact number of days between two dates.", "=DAYS(B1, A1)"],
                    ["DAYS360", "=DAYS360(start_date, end_date, [method])", "Days between dates based on a 360-day year.", "=DAYS360(A1, B1)"],
                    ["NETWORKDAYS", "=NETWORKDAYS(start, end, [holidays])", "Counts working days (Mon–Fri) excluding holidays.", "=NETWORKDAYS(A1, B1, H1:H10)"],
                    ["NETWORKDAYS.INTL", "=NETWORKDAYS.INTL(start, end, [wknd], [hol])", "Working days with custom weekend (e.g., 11 = Sunday only).", "=NETWORKDAYS.INTL(A1, B1, 11)"],
                    ["WORKDAY", "=WORKDAY(start_date, days, [holidays])", "Returns date N working days in the future/past.", "=WORKDAY(TODAY(), 10)"],
                    ["WORKDAY.INTL", "=WORKDAY.INTL(start, days, [wknd], [hol])", "Workday date with custom weekend days.", "=WORKDAY.INTL(TODAY(), 15, 11)"],
                    ["YEARFRAC", "=YEARFRAC(start_date, end_date, [basis])", "Fraction of a year between two dates.", "=YEARFRAC(A1, B1, 1)"]
                ]
            },
            {
                heading: "6. Statistical Functions (66 Functions)",
                text: "Analyze student scores, averages, rankings, distributions, variance, correlation, and forecasting.",
                shortcut: "Highlight numbers and check the bottom-right Status Bar for instant Sum/Average/Count",
                formulas: [
                    ["AVERAGE", "=AVERAGE(num1, [num2], ...)", "Arithmetic mean of numbers (ignores text/blanks).", "=AVERAGE(A1:A10)"],
                    ["AVERAGEA", "=AVERAGEA(val1, [val2], ...)", "Average treating text as 0 and TRUE as 1.", "=AVERAGEA(A1:A10)"],
                    ["AVERAGEIF", "=AVERAGEIF(range, criteria, [avg_range])", "Average of cells matching one condition.", "=AVERAGEIF(B1:B10, \">50\")"],
                    ["AVERAGEIFS", "=AVERAGEIFS(avg_range, crit_r1, crit1, ...)", "Average matching multiple conditions.", "=AVERAGEIFS(C1:C10, A1:A10, \"8th\")"],
                    ["COUNT", "=COUNT(val1, [val2], ...)", "Counts cells containing numbers only.", "=COUNT(A1:A50)"],
                    ["COUNTA", "=COUNTA(val1, [val2], ...)", "Counts all non-empty cells (text + numbers).", "=COUNTA(A1:A50)"],
                    ["COUNTBLANK", "=COUNTBLANK(range)", "Counts empty cells in a range.", "=COUNTBLANK(A1:A50)"],
                    ["COUNTIF", "=COUNTIF(range, criteria)", "Counts cells matching one condition.", "=COUNTIF(B1:B50, \"Present\")"],
                    ["COUNTIFS", "=COUNTIFS(crit_r1, crit1, [crit_r2, crit2])", "Counts rows matching multiple conditions.", "=COUNTIFS(A1:A50,\"8th\", B1:B50,\"Pass\")"],
                    ["MAX / MAXA", "=MAX(num1, ...) | =MAXA(val1, ...)", "Returns highest value in a range.", "=MAX(A1:A50)"],
                    ["MAXIFS", "=MAXIFS(max_range, crit_r1, crit1, ...)", "Highest value matching one or more conditions.", "=MAXIFS(C1:C50, A1:A50, \"8th\")"],
                    ["MIN / MINA", "=MIN(num1, ...) | =MINA(val1, ...)", "Returns lowest value in a range.", "=MIN(A1:A50)"],
                    ["MINIFS", "=MINIFS(min_range, crit_r1, crit1, ...)", "Lowest value matching one or more conditions.", "=MINIFS(C1:C50, A1:A50, \"8th\")"],
                    ["MEDIAN", "=MEDIAN(num1, [num2], ...)", "Returns middle value of a sorted set.", "=MEDIAN(A1:A20)"],
                    ["MODE.SNGL / MODE.MULT", "=MODE.SNGL(n1,...) | =MODE.MULT(n1,...)", "Most frequently occurring number(s).", "=MODE.SNGL(A1:A20)"],
                    ["LARGE", "=LARGE(array, k)", "Returns the k-th largest value (e.g., 2nd topper).", "=LARGE(B1:B50, 2)"],
                    ["SMALL", "=SMALL(array, k)", "Returns the k-th smallest value.", "=SMALL(B1:B50, 3)"],
                    ["RANK.EQ / RANK.AVG", "=RANK.EQ(num, ref, [order])", "Rank of a number in a list (0=Desc, 1=Asc).", "=RANK.EQ(B2, $B$2:$B$50, 0)"],
                    ["PERCENTILE.INC / .EXC", "=PERCENTILE.INC(array, k)", "Returns k-th percentile (0 to 1).", "=PERCENTILE.INC(A1:A50, 0.9)"],
                    ["PERCENTRANK.INC / .EXC", "=PERCENTRANK.INC(array, x, [sig])", "Percentage rank of a value in a dataset.", "=PERCENTRANK.INC(A1:A50, A2)"],
                    ["QUARTILE.INC / .EXC", "=QUARTILE.INC(array, quart)", "Returns quartile (0=Min, 1=25%, 2=Med, 3=75%, 4=Max).", "=QUARTILE.INC(A1:A50, 3)"],
                    ["STDEV.S / STDEV.P", "=STDEV.S(n1,...) | =STDEV.P(n1,...)", "Standard deviation of a Sample (.S) or Population (.P).", "=STDEV.S(A1:A20)"],
                    ["STDEVA / STDEVPA", "=STDEVA(v1,...) | =STDEVPA(v1,...)", "Standard deviation including text/logicals.", "=STDEVA(A1:A20)"],
                    ["VAR.S / VAR.P", "=VAR.S(n1,...) | =VAR.P(n1,...)", "Variance of a Sample (.S) or Population (.P).", "=VAR.S(A1:A20)"],
                    ["VARA / VARPA", "=VARA(v1,...) | =VARPA(v1,...)", "Variance including text/logicals.", "=VARA(A1:A20)"],
                    ["AVEDEV", "=AVEDEV(num1, [num2], ...)", "Average of absolute deviations from the mean.", "=AVEDEV(A1:A10)"],
                    ["DEVSQ", "=DEVSQ(num1, [num2], ...)", "Sum of squares of deviations from sample mean.", "=DEVSQ(A1:A10)"],
                    ["GEOMEAN / HARMEAN", "=GEOMEAN(n1,...) | =HARMEAN(n1,...)", "Geometric mean and Harmonic mean.", "=GEOMEAN(A1:A5)"],
                    ["TRIMMEAN", "=TRIMMEAN(array, percent)", "Mean excluding a percentage of extreme outliers.", "=TRIMMEAN(A1:A20, 0.2)"],
                    ["FREQUENCY", "=FREQUENCY(data_array, bins_array)", "Counts how often values fall into intervals/bins.", "=FREQUENCY(A1:A50, C1:C5)"],
                    ["CORREL / PEARSON", "=CORREL(array1, array2)", "Correlation coefficient (-1 to +1) between two sets.", "=CORREL(A1:A10, B1:B10)"],
                    ["COVARIANCE.P / .S", "=COVARIANCE.S(array1, array2)", "Population or Sample covariance of two datasets.", "=COVARIANCE.S(A1:A10, B1:B10)"],
                    ["SLOPE / INTERCEPT / RSQ", "=SLOPE(y,x) | =INTERCEPT(y,x) | =RSQ(y,x)", "Linear regression slope, y-intercept, and R-squared.", "=SLOPE(B1:B10, A1:A10)"],
                    ["STEYX", "=STEYX(known_y, known_x)", "Standard error of predicted y-value in regression.", "=STEYX(B1:B10, A1:A10)"],
                    ["FORECAST.LINEAR", "=FORECAST.LINEAR(x, known_y, known_x)", "Predicts a future value using linear regression.", "=FORECAST.LINEAR(13, B1:B12, A1:A12)"],
                    ["FORECAST.ETS", "=FORECAST.ETS(target, values, timeline)", "Seasonal time-series forecasting (Exponential Smoothing).", "=FORECAST.ETS(A13, B1:B12, A1:A12)"],
                    ["FORECAST.ETS.CONFINT / SEASONALITY / STAT", "=FORECAST.ETS.SEASONALITY(vals, timeline)", "Confidence interval, seasonality length & stats for ETS.", "=FORECAST.ETS.SEASONALITY(B1:B24, A1:A24)"],
                    ["TREND / GROWTH", "=TREND(y, x, new_x) | =GROWTH(y, x, new_x)", "Linear or exponential trend values.", "=TREND(B1:B10, A1:A10, A11:A13)"],
                    ["LINEST / LOGEST", "=LINEST(y, [x], [const], [stats])", "Full linear or exponential regression statistics array.", "=LINEST(B1:B10, A1:A10, TRUE, TRUE)"],
                    ["STANDARDIZE", "=STANDARDIZE(x, mean, standard_dev)", "Returns normalized Z-score.", "=STANDARDIZE(85, 70, 10) → 1.5"],
                    ["NORM.DIST / NORM.INV", "=NORM.DIST(x, mean, sd, cum)", "Normal distribution probability & inverse.", "=NORM.DIST(80, 70, 10, TRUE)"],
                    ["NORM.S.DIST / NORM.S.INV", "=NORM.S.DIST(z, cum)", "Standard normal distribution (mean=0, sd=1).", "=NORM.S.DIST(1.96, TRUE)"],
                    ["T.DIST / .2T / .RT / T.INV / T.TEST", "=T.TEST(arr1, arr2, tails, type)", "Student's t-distribution, inverse & t-test p-value.", "=T.TEST(A1:A10, B1:B10, 2, 2)"],
                    ["CHISQ.DIST / .INV / .TEST", "=CHISQ.TEST(actual_range, expected_range)", "Chi-squared distribution, inverse & independence test.", "=CHISQ.TEST(A1:B3, D1:E3)"],
                    ["F.DIST / .INV / .TEST", "=F.TEST(array1, array2)", "F-probability distribution, inverse & F-test.", "=F.TEST(A1:A10, B1:B10)"],
                    ["Z.TEST", "=Z.TEST(array, x, [sigma])", "One-tailed probability value of a z-test.", "=Z.TEST(A1:A20, 50)"],
                    ["BINOM.DIST / .RANGE / .INV", "=BINOM.DIST(s, trials, prob, cum)", "Binomial distribution probability & inverse.", "=BINOM.DIST(3, 10, 0.5, FALSE)"],
                    ["NEGBINOM.DIST / HYPGEOM.DIST", "=HYPGEOM.DIST(s, n_s, p_s, n_p, cum)", "Negative binomial & hypergeometric distributions.", "=HYPGEOM.DIST(1, 4, 8, 20, FALSE)"],
                    ["POISSON.DIST / EXPON.DIST", "=POISSON.DIST(x, mean, cum)", "Poisson & Exponential distributions.", "=POISSON.DIST(2, 5, FALSE)"],
                    ["BETA.DIST / .INV / GAMMA.DIST / .INV", "=GAMMA(num) | =GAMMALN.PRECISE(x)", "Beta & Gamma distributions and Gamma functions.", "=GAMMA(5) → 24"],
                    ["LOGNORM.DIST / .INV / WEIBULL.DIST", "=WEIBULL.DIST(x, alpha, beta, cum)", "Lognormal & Weibull reliability distributions.", "=WEIBULL.DIST(105, 20, 100, TRUE)"],
                    ["CONFIDENCE.NORM / .T", "=CONFIDENCE.NORM(alpha, sd, size)", "Confidence interval margin for a population mean.", "=CONFIDENCE.NORM(0.05, 2.5, 50)"],
                    ["KURT / SKEW / SKEW.P", "=KURT(n1,...) | =SKEW(n1,...)", "Kurtosis (tailedness) and Skewness (asymmetry).", "=SKEW(A1:A20)"],
                    ["PERMUT / PERMUTATIONA", "=PERMUT(num, chosen) | =PERMUTATIONA(n, c)", "Permutations without / with repetition.", "=PERMUT(5, 2) → 20"],
                    ["PROB / PHI / GAUSS / FISHER / FISHERINV", "=PROB(x_range, prob_range, lower, [upper])", "Probability between limits, density, & Fisher transform.", "=GAUSS(1.96) → 0.475"]
                ]
            },
            {
                heading: "7. Financial Functions (43 Functions)",
                text: "Calculate Loan EMIs, SIP/investment returns, NPV, IRR, asset depreciation, and bond yields.",
                shortcut: "For Monthly EMI: divide annual rate by 12 and multiply years by 12",
                formulas: [
                    ["PMT", "=PMT(rate, nper, pv, [fv], [type])", "Calculates fixed loan EMI / periodic payment.", "=PMT(10%/12, 60, -500000)"],
                    ["IPMT", "=IPMT(rate, per, nper, pv, [fv], [type])", "Interest portion of a specific payment period.", "=IPMT(10%/12, 1, 60, -500000)"],
                    ["PPMT", "=PPMT(rate, per, nper, pv, [fv], [type])", "Principal portion of a specific payment period.", "=PPMT(10%/12, 1, 60, -500000)"],
                    ["CUMIPMT", "=CUMIPMT(rate, nper, pv, start, end, type)", "Cumulative interest paid between two periods.", "=CUMIPMT(10%/12, 60, 500000, 1, 12, 0)"],
                    ["CUMPRINC", "=CUMPRINC(rate, nper, pv, start, end, type)", "Cumulative principal paid between two periods.", "=CUMPRINC(10%/12, 60, 500000, 1, 12, 0)"],
                    ["ISPMT", "=ISPMT(rate, per, nper, pv)", "Interest paid for an even-principal-payment loan.", "=ISPMT(10%/12, 1, 36, 100000)"],
                    ["FV", "=FV(rate, nper, pmt, [pv], [type])", "Future Value of an investment/SIP.", "=FV(12%/12, 120, -5000)"],
                    ["FVSCHEDULE", "=FVSCHEDULE(principal, schedule)", "Future value after a series of changing interest rates.", "=FVSCHEDULE(10000, {0.08,0.09,0.1})"],
                    ["PV", "=PV(rate, nper, pmt, [fv], [type])", "Present Value of future periodic payments.", "=PV(8%/12, 60, -10000)"],
                    ["NPV", "=NPV(rate, val1, [val2], ...)", "Net Present Value of evenly spaced cash flows.", "=NPV(10%, B2:B6) + B1"],
                    ["XNPV", "=XNPV(rate, values, dates)", "Net Present Value for irregular cash flow dates.", "=XNPV(10%, B1:B5, A1:A5)"],
                    ["IRR", "=IRR(values, [guess])", "Internal Rate of Return for periodic cash flows.", "=IRR(A1:A6)"],
                    ["XIRR", "=XIRR(values, dates, [guess])", "Annualized return for irregular dates (Mutual Funds/SIP).", "=XIRR(B1:B10, A1:A10)"],
                    ["MIRR", "=MIRR(values, finance_rate, reinvest_rate)", "Modified Internal Rate of Return.", "=MIRR(A1:A6, 10%, 12%)"],
                    ["RATE", "=RATE(nper, pmt, pv, [fv], [type])", "Interest rate per period of an annuity/loan.", "=RATE(60, -10624, 500000)*12"],
                    ["NPER", "=NPER(rate, pmt, pv, [fv], [type])", "Number of periods required to pay off a loan.", "=NPER(10%/12, -10000, 400000)"],
                    ["PDURATION", "=PDURATION(rate, pv, fv)", "Number of periods for investment to reach target value.", "=PDURATION(10%, 10000, 20000)"],
                    ["RRI", "=RRI(nper, pv, fv)", "Equivalent compound annual growth rate (CAGR).", "=RRI(5, 10000, 16105) → 10%"],
                    ["EFFECT", "=EFFECT(nominal_rate, npery)", "Effective annual interest rate with compounding.", "=EFFECT(12%, 12) → 12.68%"],
                    ["NOMINAL", "=NOMINAL(effect_rate, npery)", "Nominal annual interest rate from effective rate.", "=NOMINAL(12.68%, 12) → 12%"],
                    ["SLN", "=SLN(cost, salvage, life)", "Straight-line depreciation per period.", "=SLN(50000, 5000, 5) → 9000"],
                    ["SYD", "=SYD(cost, salvage, life, per)", "Sum-of-years' digits depreciation.", "=SYD(50000, 5000, 5, 1)"],
                    ["DB", "=DB(cost, salvage, life, period, [month])", "Fixed-declining balance depreciation.", "=DB(50000, 5000, 5, 1)"],
                    ["DDB", "=DDB(cost, salvage, life, period, [factor])", "Double-declining balance depreciation.", "=DDB(50000, 5000, 5, 1)"],
                    ["VDB", "=VDB(cost, salvage, life, start, end)", "Variable declining balance depreciation.", "=VDB(50000, 5000, 5, 0, 1)"],
                    ["AMORDEGRC / AMORLINC", "=AMORLINC(cost, purch, first, salv, per, rate)", "French accounting system depreciation.", "=AMORLINC(2400, A1, B1, 300, 1, 0.15)"],
                    ["ACCRINT / ACCRINTM", "=ACCRINT(issue, first, settle, rate, par, freq)", "Accrued interest for periodic / maturity securities.", "=ACCRINT(A1, B1, C1, 8%, 1000, 2)"],
                    ["PRICE / PRICEDISC / PRICEMAT", "=PRICE(settle, mat, rate, yld, redemp, freq)", "Price per $100 face value of a security/bond.", "=PRICE(A1, B1, 6%, 5.5%, 100, 2)"],
                    ["YIELD / YIELDDISC / YIELDMAT", "=YIELD(settle, mat, rate, pr, redemp, freq)", "Annual yield of a bond or discounted security.", "=YIELD(A1, B1, 6%, 98, 100, 2)"],
                    ["ODDFPRICE / ODDFYIELD / ODDLPRICE / ODDLYIELD", "=ODDFPRICE(settle, mat, issue, first, ...)", "Price & yield for bonds with odd first/last periods.", "=ODDFPRICE(A1,B1,C1,D1,8%,7%,100,2)"],
                    ["DURATION / MDURATION", "=DURATION(settle, mat, coupon, yld, freq)", "Macaulay & Modified duration of a bond.", "=DURATION(A1, B1, 8%, 9%, 2)"],
                    ["DISC / INTRATE / RECEIVED", "=DISC(settle, mat, pr, redemption, [basis])", "Discount rate, interest rate & maturity amount.", "=DISC(A1, B1, 97.5, 100)"],
                    ["TBILLEQ / TBILLPRICE / TBILLYIELD", "=TBILLPRICE(settle, mat, discount)", "Treasury bill bond-equivalent yield, price, and yield.", "=TBILLPRICE(A1, B1, 5.2%)"],
                    ["COUPDAYBS / COUPDAYS / COUPDAYSNC", "=COUPDAYS(settle, mat, freq, [basis])", "Days in coupon period (before, total, next).", "=COUPDAYS(A1, B1, 2)"],
                    ["COUPNCD / COUPNUM / COUPPCD", "=COUPNUM(settle, mat, freq, [basis])", "Next/previous coupon date & number of coupons.", "=COUPNUM(A1, B1, 2)"],
                    ["DOLLARDE / DOLLARFR", "=DOLLARDE(fractional_dollar, fraction)", "Converts fractional & decimal dollar prices.", "=DOLLARDE(1.02, 16) → 1.125"]
                ]
            },
            {
                heading: "8. Information Functions (20 Functions)",
                text: "Inspect cell types, detect blanks or errors, get sheet counts, and validate inputs before calculating.",
                shortcut: "Combine ISBLANK or ISNUMBER inside IF() to prevent broken reports",
                formulas: [
                    ["ISBLANK", "=ISBLANK(value)", "TRUE if the referenced cell is completely empty.", "=IF(ISBLANK(A1), \"Empty\", A1)"],
                    ["ISERROR", "=ISERROR(value)", "TRUE for ANY Excel error (#N/A, #DIV/0!, etc.).", "=ISERROR(A1/B1)"],
                    ["ISERR", "=ISERR(value)", "TRUE for any error EXCEPT #N/A.", "=ISERR(A1)"],
                    ["ISNA", "=ISNA(value)", "TRUE only if the error is #N/A.", "=ISNA(VLOOKUP(A1,B:C,2,0))"],
                    ["ISNUMBER", "=ISNUMBER(value)", "TRUE if cell holds a number (or valid date).", "=ISNUMBER(SEARCH(\"a\", A1))"],
                    ["ISTEXT", "=ISTEXT(value)", "TRUE if cell contains text.", "=ISTEXT(A1)"],
                    ["ISNONTEXT", "=ISNONTEXT(value)", "TRUE if cell is not text (numbers, blanks, dates).", "=ISNONTEXT(A1)"],
                    ["ISLOGICAL", "=ISLOGICAL(value)", "TRUE if value is boolean TRUE or FALSE.", "=ISLOGICAL(A1)"],
                    ["ISFORMULA", "=ISFORMULA(reference)", "TRUE if the referenced cell contains a formula.", "=ISFORMULA(C10)"],
                    ["ISREF", "=ISREF(value)", "TRUE if argument is a valid cell reference.", "=ISREF(A1)"],
                    ["ISEVEN", "=ISEVEN(number)", "TRUE if number is even.", "=ISEVEN(4) → TRUE"],
                    ["ISODD", "=ISODD(number)", "TRUE if number is odd.", "=ISODD(5) → TRUE"],
                    ["TYPE", "=TYPE(value)", "Code for data type (1=Num, 2=Text, 4=Bool, 16=Err, 64=Arr).", "=TYPE(A1)"],
                    ["ERROR.TYPE", "=ERROR.TYPE(error_val)", "Returns error code number (1=#NULL! to 8=#GETTING_DATA).", "=ERROR.TYPE(A1)"],
                    ["CELL", "=CELL(info_type, [reference])", "Returns formatting, filename, address, or width of cell.", "=CELL(\"filename\", A1)"],
                    ["INFO", "=INFO(type_text)", "Returns operating environment info (OS, directory, version).", "=INFO(\"system\")"],
                    ["N", "=N(value)", "Converts value to a number (TRUE→1, text→0).", "=N(TRUE) → 1"],
                    ["NA", "=NA()", "Intentionally generates #N/A (useful to hide chart points).", "=IF(A1=0, NA(), A1)"],
                    ["SHEET", "=SHEET([value])", "Returns sheet index number of referenced sheet.", "=SHEET()"],
                    ["SHEETS", "=SHEETS([reference])", "Returns total number of sheets in workbook.", "=SHEETS()"]
                ]
            },
            {
                heading: "9. Database Functions (12 Functions)",
                text: "Run criteria-based queries directly on structured database tables using a separate criteria range.",
                shortcut: "All Database functions share exact syntax: =DFUNC(database, field, criteria)",
                formulas: [
                    ["DSUM", "=DSUM(database, field, criteria)", "Sums values in a database column matching criteria range.", "=DSUM(A1:D50, \"Fees\", F1:G2)"],
                    ["DAVERAGE", "=DAVERAGE(database, field, criteria)", "Averages matching records in a database column.", "=DAVERAGE(A1:D50, \"Marks\", F1:G2)"],
                    ["DCOUNT", "=DCOUNT(database, field, criteria)", "Counts numeric cells in matching database records.", "=DCOUNT(A1:D50, \"Marks\", F1:G2)"],
                    ["DCOUNTA", "=DCOUNTA(database, field, criteria)", "Counts non-blank cells in matching database records.", "=DCOUNTA(A1:D50, \"Name\", F1:G2)"],
                    ["DMAX", "=DMAX(database, field, criteria)", "Maximum value among matching database records.", "=DMAX(A1:D50, \"Marks\", F1:G2)"],
                    ["DMIN", "=DMIN(database, field, criteria)", "Minimum value among matching database records.", "=DMIN(A1:D50, \"Marks\", F1:G2)"],
                    ["DGET", "=DGET(database, field, criteria)", "Extracts a single unique value matching criteria.", "=DGET(A1:D50, \"Phone\", F1:G2)"],
                    ["DPRODUCT", "=DPRODUCT(database, field, criteria)", "Multiplies values in matching database records.", "=DPRODUCT(A1:D50, \"Qty\", F1:G2)"],
                    ["DSTDEV", "=DSTDEV(database, field, criteria)", "Sample standard deviation of matching records.", "=DSTDEV(A1:D50, \"Marks\", F1:G2)"],
                    ["DSTDEVP", "=DSTDEVP(database, field, criteria)", "Population standard deviation of matching records.", "=DSTDEVP(A1:D50, \"Marks\", F1:G2)"],
                    ["DVAR", "=DVAR(database, field, criteria)", "Sample variance of matching records.", "=DVAR(A1:D50, \"Marks\", F1:G2)"],
                    ["DVARP", "=DVARP(database, field, criteria)", "Population variance of matching records.", "=DVARP(A1:D50, \"Marks\", F1:G2)"]
                ]
            },
            {
                heading: "10. Engineering Functions (40 Functions)",
                text: "Unit conversions (kg/lbs, km/mi, °C/°F), binary/hexadecimal number systems, bitwise logic, complex numbers, and Bessel functions.",
                shortcut: "CONVERT supports weight, distance, time, temperature, speed, area, and volume!",
                formulas: [
                    ["CONVERT", "=CONVERT(number, from_unit, to_unit)", "Converts a number from one measurement unit to another.", "=CONVERT(100, \"C\", \"F\") → 212"],
                    ["BIN2DEC / BIN2HEX / BIN2OCT", "=BIN2DEC(num) | =BIN2HEX(n) | =BIN2OCT(n)", "Converts Binary to Decimal, Hexadecimal, or Octal.", "=BIN2DEC(1010) → 10"],
                    ["DEC2BIN / DEC2HEX / DEC2OCT", "=DEC2BIN(num, [places])", "Converts Decimal to Binary, Hexadecimal, or Octal.", "=DEC2BIN(10) → \"1010\""],
                    ["HEX2BIN / HEX2DEC / HEX2OCT", "=HEX2DEC(num)", "Converts Hexadecimal to Binary, Decimal, or Octal.", "=HEX2DEC(\"FF\") → 255"],
                    ["OCT2BIN / OCT2DEC / OCT2HEX", "=OCT2DEC(num)", "Converts Octal to Binary, Decimal, or Hexadecimal.", "=OCT2DEC(17) → 15"],
                    ["DELTA", "=DELTA(num1, [num2])", "Tests if two numbers are equal (returns 1 or 0).", "=DELTA(5, 5) → 1"],
                    ["GESTEP", "=GESTEP(number, [step])", "Tests if number >= step threshold (returns 1 or 0).", "=GESTEP(5, 4) → 1"],
                    ["BITAND / BITOR / BITXOR", "=BITAND(n1, n2) | =BITOR(n1, n2) | =BITXOR(n1, n2)", "Bitwise AND, OR, and XOR of two integers.", "=BITAND(5, 3) → 1"],
                    ["BITLSHIFT / BITRSHIFT", "=BITLSHIFT(num, shift) | =BITRSHIFT(num, shift)", "Shifts bits left or right by specified amount.", "=BITLSHIFT(4, 2) → 16"],
                    ["COMPLEX", "=COMPLEX(real_num, i_num, [suffix])", "Creates a complex number text (a + bi).", "=COMPLEX(3, 4) → \"3+4i\""],
                    ["IMREAL / IMAGINARY", "=IMREAL(inumber) | =IMAGINARY(inumber)", "Extracts real or imaginary coefficient.", "=IMAGINARY(\"3+4i\") → 4"],
                    ["IMABS / IMARGUMENT / IMCONJUGATE", "=IMABS(inumber) | =IMCONJUGATE(inumber)", "Modulus, phase angle, or conjugate of complex number.", "=IMABS(\"3+4i\") → 5"],
                    ["IMSUM / IMSUB / IMPRODUCT / IMDIV", "=IMSUM(in1, in2) | =IMPRODUCT(in1, in2)", "Add, subtract, multiply, or divide complex numbers.", "=IMSUM(\"3+4i\", \"1+2i\") → \"4+6i\""],
                    ["IMPOWER / IMSQRT / IMEXP / IMLN / IMLOG10 / IMLOG2", "=IMPOWER(inumber, n) | =IMSQRT(inumber)", "Powers, roots, exponentials & logs of complex numbers.", "=IMPOWER(\"1+i\", 2) → \"2i\""],
                    ["IMSIN / IMCOS / IMTAN / IMSINH / IMCOSH / IMCSC / IMSEC / IMCOT", "=IMSIN(inumber) | =IMCOS(inumber)", "Trigonometric & hyperbolic functions for complex numbers.", "=IMCOS(\"1+i\")"],
                    ["ERF / ERF.PRECISE / ERFC / ERFC.PRECISE", "=ERF(lower, [upper]) | =ERFC(x)", "Error function & complementary error function.", "=ERF(0.745)"],
                    ["BESSELI / BESSELJ / BESSELK / BESSELY", "=BESSELJ(x, n)", "Modified and regular Bessel functions.", "=BESSELJ(1.9, 2)"]
                ]
            },
            {
                heading: "11. Cube Functions (7 Functions)",
                text: "Query OLAP data cubes and Power Pivot Data Models directly inside worksheet cells.",
                shortcut: "Convert any Data Model PivotTable to Cube formulas via PivotTable Analyze > OLAP Tools",
                formulas: [
                    ["CUBEVALUE", "=CUBEVALUE(conn, [member_expr1], ...)", "Fetches an aggregated value from a Data Model / OLAP cube.", "=CUBEVALUE(\"ThisWorkbookDataModel\", \"[Measures].[Total]\")"],
                    ["CUBEMEMBER", "=CUBEMEMBER(conn, member_expr, [caption])", "Defines a member or tuple from a cube.", "=CUBEMEMBER(\"Sales\", \"[Time].[2026]\")"],
                    ["CUBEMEMBERPROPERTY", "=CUBEMEMBERPROPERTY(conn, member, prop)", "Returns value of a property for a cube member.", "=CUBEMEMBERPROPERTY(\"Sales\", A1, \"Email\")"],
                    ["CUBERANKEDMEMBER", "=CUBERANKEDMEMBER(conn, set_expr, rank)", "Returns nth/ranked member in a cube set.", "=CUBERANKEDMEMBER(\"Sales\", $A$1, 1)"],
                    ["CUBESET", "=CUBESET(conn, set_expr, [caption], [sort])", "Defines a calculated set of members or tuples.", "=CUBESET(\"Sales\", \"[Product].Children\")"],
                    ["CUBESETCOUNT", "=CUBESETCOUNT(set)", "Returns total number of items in a CUBESET.", "=CUBESETCOUNT(A1)"],
                    ["CUBEKPIMEMBER", "=CUBEKPIMEMBER(conn, kpi_name, kpi_prop)", "Returns Key Performance Indicator (KPI) property.", "=CUBEKPIMEMBER(\"Sales\", \"Profit\", 1)"]
                ]
            },
            {
                heading: "12. Web & Compatibility Functions (22 Functions)",
                text: "Interact with web APIs/XML and understand legacy compatibility formulas still found in older workbooks.",
                shortcut: "Prefer modern .S / .P / .EQ equivalents over older compatibility functions in new sheets",
                formulas: [
                    ["ENCODEURL", "=ENCODEURL(text)", "Returns a URL-encoded text string for web links.", "=ENCODEURL(\"New Delhi\") → \"New%20Delhi\""],
                    ["WEBSERVICE", "=WEBSERVICE(url)", "Fetches raw data from a web API URL (Windows Excel).", "=WEBSERVICE(\"https://api.example.com/rate\")"],
                    ["FILTERXML", "=FILTERXML(xml, xpath)", "Extracts specific data from XML using XPath.", "=FILTERXML(A1, \"//price\")"],
                    ["RANK", "=RANK(number, ref, [order])", "Compatibility version of RANK.EQ.", "=RANK(B2, $B$2:$B$20)"],
                    ["STDEV / STDEVP", "=STDEV(n1,...) | =STDEVP(n1,...)", "Compatibility versions of STDEV.S and STDEV.P.", "=STDEV(A1:A10)"],
                    ["VAR / VARP", "=VAR(n1,...) | =VARP(n1,...)", "Compatibility versions of VAR.S and VAR.P.", "=VAR(A1:A10)"],
                    ["MODE", "=MODE(num1, [num2], ...)", "Compatibility version of MODE.SNGL.", "=MODE(A1:A10)"],
                    ["PERCENTILE / PERCENTRANK", "=PERCENTILE(arr, k) | =PERCENTRANK(arr, x)", "Compatibility versions of PERCENTILE.INC / PERCENTRANK.INC.", "=PERCENTILE(A1:A20, 0.75)"],
                    ["QUARTILE", "=QUARTILE(array, quart)", "Compatibility version of QUARTILE.INC.", "=QUARTILE(A1:A20, 1)"],
                    ["CEILING / FLOOR", "=CEILING(num, sig) | =FLOOR(num, sig)", "Compatibility versions of CEILING.MATH / FLOOR.MATH.", "=CEILING(14, 5) → 15"],
                    ["FORECAST", "=FORECAST(x, known_y, known_x)", "Compatibility version of FORECAST.LINEAR.", "=FORECAST(10, B1:B9, A1:A9)"],
                    ["NORMDIST / NORMINV / NORMSDIST / NORMSINV", "=NORMDIST(x, mean, sd, cum)", "Compatibility versions of NORM.DIST / NORM.S.DIST.", "=NORMDIST(80, 70, 10, TRUE)"],
                    ["TDIST / TINV / TTEST", "=TTEST(arr1, arr2, tails, type)", "Compatibility versions of T.DIST / T.INV / T.TEST.", "=TTEST(A1:A10, B1:B10, 2, 2)"],
                    ["CHIDIST / CHIINV / CHITEST", "=CHITEST(actual, expected)", "Compatibility versions of CHISQ functions.", "=CHITEST(A1:B2, D1:E2)"],
                    ["FDIST / FINV / FTEST", "=FTEST(array1, array2)", "Compatibility versions of F.DIST / F.TEST.", "=FTEST(A1:A10, B1:B10)"],
                    ["ZTEST / CONFIDENCE", "=ZTEST(arr, x) | =CONFIDENCE(alpha, sd, size)", "Compatibility versions of Z.TEST / CONFIDENCE.NORM.", "=CONFIDENCE(0.05, 2, 50)"],
                    ["BINOMDIST / CRITBINOM / HYPGEOMDIST / NEGBINOMDIST", "=BINOMDIST(s, trials, p, cum)", "Compatibility versions of binomial/hypergeometric functions.", "=BINOMDIST(2, 5, 0.5, FALSE)"],
                    ["BETADIST / BETAINV / GAMMADIST / GAMMAINV", "=GAMMADIST(x, alpha, beta, cum)", "Compatibility versions of BETA / GAMMA functions.", "=GAMMADIST(10, 9, 2, FALSE)"],
                    ["EXPONDIST / LOGNORMDIST / LOGINV / POISSON / WEIBULL", "=POISSON(x, mean, cum)", "Compatibility versions of modern .DIST functions.", "=POISSON(3, 5, TRUE)"],
                    ["COVAR", "=COVAR(array1, array2)", "Compatibility version of COVARIANCE.P.", "=COVAR(A1:A10, B1:B10)"],
                    ["CALL / REGISTER.ID", "=REGISTER.ID(module, proc, [type])", "Advanced DLL external code calling (legacy).", "=REGISTER.ID(\"Kernel32\", \"GetTickCount\")"],
                    ["SQL.REQUEST / EUROCONVERT", "=EUROCONVERT(num, src, target)", "Legacy add-in currency/SQL conversion.", "=EUROCONVERT(100, \"DEM\", \"EUR\")"]
                ]
            },
            {
                heading: "13. Formula Operators, References & Error Codes (20 Essentials)",
                text: "Every symbol used to build formulas and every Excel error message decoded so you can fix mistakes in seconds.",
                shortcut: "Press Ctrl + ` (backtick) to show ALL formulas on your sheet at once!",
                formulas: [
                    ["+  -  *  /", "=A1+B1 | =A1-B1 | =A1*B1 | =A1/B1", "Add, Subtract, Multiply, Divide.", "=(A1+B1)*2"],
                    ["^ (Caret)", "=base^exponent", "Raises a number to a power.", "=5^2 → 25"],
                    ["& (Ampersand)", "=text1 & text2", "Joins (concatenates) text strings.", "=A1 & \" \" & B1"],
                    ["=  <>  >  <  >=  <=", "=A1<>B1", "Comparison operators (<> means Not Equal To).", "=IF(A1<>\"\", \"Filled\", \"Blank\")"],
                    ["$ (Absolute Lock)", "=$A$1 | =$A1 | =A$1", "Locks column and/or row when copying formulas.", "=B2*$E$1"],
                    [":  ,  (space)", "=SUM(A1:A10, C1:C10)", "Range (:), Union (,), and Intersection (space).", "=SUM(A1:A5, B1:B5)"],
                    ["* and ? (Wildcards)", "=*text* | =?at", "* matches any characters; ? matches 1 character.", "=COUNTIF(A1:A50, \"*Sharma*\")"],
                    ["# (Spill Operator)", "=A1#", "References the entire dynamic spill range from A1.", "=SUM(A1#)"],
                    ["@ (Implicit Intersection)", "=@Table1[Marks]", "Returns a single value from the current row.", "=@A1:A10"],
                    ["#DIV/0!", "Division by Zero Error", "Formula tried to divide by 0 or an empty cell.", "Fix: =IFERROR(A1/B1, 0)"],
                    ["#VALUE!", "Wrong Data Type Error", "Math attempted on text (e.g., =\"Hello\" + 5).", "Fix: Check for text/spaces in number cells"],
                    ["#NAME?", "Unrecognized Name Error", "Misspelled formula name or missing quotes on text.", "Fix: Check spelling (=SUM not =SUMM)"],
                    ["#REF!", "Invalid Cell Reference", "A row, column, or sheet used in formula was deleted.", "Fix: Press Ctrl+Z or re-select valid range"],
                    ["#N/A", "Value Not Available", "VLOOKUP/XLOOKUP/MATCH couldn't find the item.", "Fix: Wrap in =IFNA(..., \"Not Found\")"],
                    ["#NUM!", "Invalid Number Error", "Impossible math (e.g., =SQRT(-9)) or too huge.", "Fix: Check inputs for negative/invalid values"],
                    ["#NULL!", "Incorrect Range Operator", "Missing comma or colon between two ranges.", "Fix: Change =SUM(A1:A5 B1:B5) to comma"],
                    ["#SPILL!", "Blocked Spill Range", "Dynamic array output blocked by data in nearby cells.", "Fix: Clear cells below/right of the formula"],
                    ["#CALC!", "Calculation Error", "Empty array result (e.g., FILTER found 0 matches).", "Fix: Add [if_empty] fallback argument"],
                    ["#####", "Column Too Narrow / Neg Date", "Number doesn't fit column width, or negative date.", "Fix: Double-click column edge to auto-fit"],
                    ["Circular Reference", "Formula Refers to Itself", "Cell A1 contains =SUM(A1:A5) creating an infinite loop.", "Fix: Exclude the formula cell from its range"]
                ]
            }
        ]
    }
];
