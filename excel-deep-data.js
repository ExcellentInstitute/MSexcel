// excel-deep-data.js
// Excellent Institute - Interactive MS Excel Deep Mode (8 Modules • 28 Lessons)

const excelDeepData = [
    // =========================================================================
    // MODULE 1: GRID, RANGES & AUTOFILL
    // =========================================================================
    {
        moduleTitle: "1. Grid, Ranges & Autofill",
        track: "BASICS",
        lessons: [
            {
                id: "ex_ranges",
                title: "Cells, Ranges & Sheet Anatomy",
                track: "BASICS",
                intro: "Every cell has a unique address made of its <strong>Column Letter</strong> + <strong>Row Number</strong> (like <code>B2</code>). A group of adjacent cells is called a <strong>Range</strong>, written with a colon between the top-left and bottom-right cell: <code>A1:D5</code>.",
                analogy: "Think of an Excel sheet like a chessboard: <code>B2</code> is one single square, while <code>A1:D5</code> draws a rectangular box covering everything from A1 down to D5.",
                sections: [
                    {
                        heading: "Our Practice Marksheet Table (A1:E6)",
                        text: "We will use this realistic Excellent Institute marksheet across our interactive Excel labs:",
                        table: {
                            headers: ["Cell", "A (Name)", "B (Course)", "C (Theory)", "D (Practical)", "E (Fee ₹)"],
                            rows: [
                                ["Row 1", "<strong>Name</strong>", "<strong>Course</strong>", "<strong>Theory</strong>", "<strong>Practical</strong>", "<strong>Fee</strong>"],
                                ["Row 2", "Aarav Das", "PGDCA", "78", "18", "4500"],
                                ["Row 3", "Priya Sahu", "DCA", "64", "20", "3000"],
                                ["Row 4", "Rohan Panda", "PGDCA", "52", "16", "4500"],
                                ["Row 5", "Sneha Nayak", "DCA", "82", "17", "3000"],
                                ["Row 6", "Bikash Swain", "PGDCA", "35", "12", ""]
                            ]
                        }
                    },
                    {
                        heading: "Range Notation Examples",
                        codeTitle: "Range Syntax",
                        code: `Single Cell      : C2          (Aarav's Theory mark = 78)
Vertical Range   : C2:C6       (All 5 students' Theory marks)
Horizontal Range : C2:D2       (Aarav's Theory & Practical marks)
Full Data Block  : A1:E6       (Entire marksheet including headers)
Non-Adjacent     : A2:A6,E2:E6 (Hold Ctrl to select separate columns)`,
                        output: `Name Box (top-left above Column A) shows your active cell or range!`,
                        dryRun: "Typing <code>A1:E6</code> directly into the <strong>Name Box</strong> and pressing <strong>Enter</strong> immediately selects that entire range without dragging your mouse.",
                        tip: "Press <strong>Ctrl + Home</strong> anytime to jump straight back to cell <code>A1</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Write the Excel range covering all Theory marks from cell C2 down to C6:",
                    template: `___0___:___1___`,
                    answers: ["C2", "C6"],
                    hint: "A range uses start_cell : end_cell (C2:C6)."
                }
            },
            {
                id: "ex_autofill",
                title: "Autofill & Double-Click Fill Handle",
                track: "BASICS",
                intro: "The tiny green square at the bottom-right corner of any selected cell is called the <strong>Fill Handle</strong>. Dragging it copies formulas or automatically continues patterns like numbers, weekdays, and months.",
                sections: [
                    {
                        heading: "How Excel Detects Patterns",
                        table: {
                            headers: ["You Type", "Drag Fill Handle Down", "Result"],
                            rows: [
                                ["<code>1</code> (one cell only)", "Drag down", "<code>1, 1, 1, 1</code> (copies 1)"],
                                ["<code>1</code> in A1, <code>2</code> in A2", "Select BOTH, drag down", "<code>1, 2, 3, 4, 5</code> (series!)"],
                                ["<code>Jan</code> or <code>Monday</code>", "Drag down", "<code>Feb, Mar...</code> / <code>Tuesday, Wednesday...</code>"],
                                ["<code>=C2+D2</code> in F2", "<strong>Double-click</strong> Fill Handle", "Auto-fills down to F6 instantly!"]
                            ]
                        },
                        tip: "<strong>Speed Trick:</strong> Instead of dragging down 5,000 rows, just <strong>double-click</strong> the green Fill Handle corner—Excel fills automatically down to the last filled row on the left!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "You want Excel to generate 10, 20, 30, 40, 50 automatically using the Fill Handle. What must you select before dragging?",
                    options: [
                        "Only a single cell containing 10",
                        "Two cells containing 10 and 20 together",
                        "An empty cell below 10",
                        "The entire column header"
                    ],
                    correctIndex: 1,
                    explanation: "Selecting two cells (10 and 20) teaches Excel the step size (+10) before dragging."
                }
            },
            {
                id: "ex_move_insert_delete",
                title: "Move, Insert & Delete Cells cleanly",
                track: "BASICS",
                intro: "Editing a live office sheet without breaking formulas means knowing the difference between <strong>Clear</strong> (emptying text) and <strong>Delete</strong> (removing the row/cell and shifting neighbors).",
                sections: [
                    {
                        heading: "Moving vs Deleting",
                        bullets: [
                            "<strong>Move Cells:</strong> Hover over the <em>border</em> of a selected range until the cursor becomes a 4-way arrow, then drag (or press <code>Ctrl + X</code> then <code>Ctrl + V</code>).",
                            "<strong>Insert Row/Column:</strong> Click a row number (e.g., Row 4) and press <code>Ctrl + Shift + +</code> to push existing rows down safely.",
                            "<strong>Delete vs Backspace:</strong> Pressing <code>Delete</code> only clears the cell contents. Right-clicking Row 4 → <strong>Delete</strong> removes the entire row and shifts Row 5 up to Row 4."
                        ],
                        tip: "When you move cells using Cut & Paste (<code>Ctrl+X</code>), Excel automatically updates formulas pointing to them!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What happens when you press the Delete key on a selected cell?",
                    options: [
                        "The entire row disappears",
                        "Only the cell's value/formula is cleared; formatting & neighbors stay in place",
                        "The worksheet is deleted",
                        "Excel closes the file"
                    ],
                    correctIndex: 1,
                    explanation: "Pressing Delete clears contents only; to remove the row itself, right-click the row header and choose Delete."
                }
            },
            {
                id: "ex_undo_shortcuts",
                title: "Undo, Redo & Speed Shortcuts",
                track: "BASICS",
                intro: "Office professionals rarely reach for the mouse during data entry. Mastering 8 core Excel shortcuts easily doubles your working speed.",
                sections: [
                    {
                        heading: "Essential Daily Excel Shortcuts",
                        table: {
                            headers: ["Shortcut", "Action"],
                            rows: [
                                ["<code>Ctrl + Z</code> / <code>Ctrl + Y</code>", "Undo last mistake / Redo action"],
                                ["<code>F2</code>", "Edit inside the active cell without erasing it"],
                                ["<code>Ctrl + Arrow Key</code>", "Jump instantly to the edge of a data block"],
                                ["<code>Ctrl + Shift + Arrow</code>", "Select from current cell to the end of data"],
                                ["<code>Ctrl + D</code> / <code>Ctrl + R</code>", "Fill Down from cell above / Fill Right from left"],
                                ["<code>Alt + =</code>", "Insert <code>=SUM()</code> automatically"]
                            ]
                        }
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Which single function key lets you edit inside a cell without overwriting existing text?",
                    template: `Press ___0___ to jump inside a cell and edit text.`,
                    answers: ["F2"],
                    hint: "It is one of the top-row function keys (F1 to F12)."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 2: FORMULAS & CELL REFERENCES
    // =========================================================================
    {
        moduleTitle: "2. Formulas & References ($)",
        track: "FORMULAS",
        lessons: [
            {
                id: "ex_formula_ops",
                title: "Formula Syntax & Arithmetic Operators",
                track: "FORMULAS",
                intro: "Every Excel formula MUST begin with an equals sign (<code>=</code>). Instead of hardcoding numbers like <code>=78+18</code>, always reference cell addresses like <code>=C2+D2</code> so results recalculate automatically whenever marks change.",
                sections: [
                    {
                        heading: "Excel Arithmetic Operators",
                        table: {
                            headers: ["Operator", "Operation", "Formula Example", "Output"],
                            rows: [
                                ["<code>+</code>", "Addition", "<code>=C2+D2</code>", "<code>96</code> (78 + 18)"],
                                ["<code>-</code>", "Subtraction", "<code>=100-C2</code>", "<code>22</code>"],
                                ["<code>*</code>", "Multiplication", "<code>=E2*0.18</code>", "<code>810</code> (18% GST)"],
                                ["<code>/</code>", "Division", "<code>=C2/80</code>", "<code>0.975</code>"],
                                ["<code>^</code>", "Exponent (Power)", "<code>=2^3</code>", "<code>8</code>"]
                            ]
                        },
                        codeTitle: "Total Marks Formula (Cell F2)",
                        code: `=C2+D2`,
                        output: `Cell F2 displays: 96`,
                        dryRun: "Excel looks inside <code>C2</code> (78) and <code>D2</code> (18), adds them, and shows <code>96</code>. If Aarav's Theory mark is later corrected to <code>80</code>, F2 instantly updates to <code>98</code>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Write a formula to multiply Quantity in B2 by Price in C2:",
                    template: `___0___B2___1___C2`,
                    answers: ["=", "*"],
                    hint: "Start with = and use * for multiplication."
                }
            },
            {
                id: "ex_parentheses",
                title: "Parentheses & Order of Operations",
                track: "FORMULAS",
                intro: "Excel calculates math using strict priority (BODMAS / PEMDAS): <strong>Parentheses first</strong>, then Exponents (<code>^</code>), Multiplication/Division (<code>* /</code>), and finally Addition/Subtraction (<code>+ -</code>).",
                sections: [
                    {
                        heading: "Why Missing Parentheses Breaks Formulas",
                        codeTitle: "Average of Two Marks",
                        code: `-- ❌ WRONG (Divides D2 by 2 first, then adds C2!):
=C2+D2/2

-- ✅ RIGHT (Adds C2 and D2 first, then divides total by 2):
=(C2+D2)/2`,
                        output: `Wrong formula (=78+18/2)  --> 87  (Incorrect!)
Right formula (=(78+18)/2) --> 48  (Correct!)`,
                        dryRun: "Without brackets, Excel computes <code>18 / 2 = 9</code> first, then <code>78 + 9 = 87</code>! Wrapping <code>(C2+D2)</code> forces addition first: <code>96 / 2 = 48</code>."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What value does Excel return for the formula: =10+5*2 ?",
                    options: ["30", "20", "25", "17"],
                    correctIndex: 1,
                    explanation: "Multiplication runs before addition: 5 * 2 = 10, then 10 + 10 = 20."
                }
            },
            {
                id: "ex_rel_abs_ref",
                title: "Relative (A1) vs Absolute ($A$1) References",
                track: "FORMULAS",
                intro: "This is the #1 skill tested in DCA/PGDCA exams and office interviews! By default, cell references are <strong>Relative</strong>—they shift automatically when copied down. Adding dollar signs (<code>$</code>) creates an <strong>Absolute Reference</strong> that stays locked to one exact cell.",
                analogy: "A relative reference says 'look 1 desk to my left'. An absolute reference (<code>$H$1</code>) says 'always look at the Principal's desk in Room H1, no matter where you sit!'",
                sections: [
                    {
                        heading: "Calculating 18% GST Using a Single Rate Cell ($H$1)",
                        text: "Suppose cell <code>H1</code> holds the GST rate <code>18%</code>, and fees are in <code>E2:E5</code>.",
                        codeTitle: "Locking the GST Rate Cell",
                        code: `-- ❌ WRONG (Relative): When dragged to Row 3, H1 shifts to empty H2!
=E2*H1

-- ✅ RIGHT (Absolute): $H$1 stays locked on H1 for every single row!
=E2*$H$1`,
                        output: `Row 2 (=E2*$H$1) -> 4500 * 18% = 810
Row 3 (=E3*$H$1) -> 3000 * 18% = 540
Row 4 (=E4*$H$1) -> 4500 * 18% = 810`,
                        dryRun: "<code>E2</code> has no <code>$</code>, so it updates to <code>E3, E4, E5</code> as you fill down. <code>$H$1</code> has dollar locks on both column H and row 1, so every row multiplies by <code>H1</code>.",
                        tip: "Click on <code>H1</code> in the formula bar and press <strong>F4</strong> to add <code>$H$1</code> instantly!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Multiply Fee in E2 by a LOCKED tax cell in H1 so dragging down works properly:",
                    template: `=E2*___0___`,
                    answers: ["$H$1"],
                    hint: "Put a $ before H and a $ before 1."
                }
            },
            {
                id: "ex_mixed_ref",
                title: "Mixed References ($A1 & A$1)",
                track: "FORMULAS",
                intro: "Sometimes you only want to lock the <strong>column</strong> (<code>$A2</code>) or only the <strong>row</strong> (<code>B$1</code>). Pressing <strong>F4</strong> repeatedly cycles through all 4 lock modes: <code>A1</code> → <code>$A$1</code> → <code>A$1</code> → <code>$A1</code>.",
                sections: [
                    {
                        heading: "One Formula for an Entire Multiplication Grid",
                        codeTitle: "2D Pricing / Multiplication Table",
                        code: `-- Row headers in A2:A10, Column headers in B1:J1
-- Put this single formula in B2 and drag right & down:
=$A2*B$1`,
                        output: `Cell B2 (=$A2*B$1) -> Row 2 * Col B
Cell D5 (=$A5*D$1) -> Row 5 * Col D`,
                        dryRun: "<code>$A2</code> keeps column A fixed while allowing the row to change downward. <code>B$1</code> keeps row 1 fixed while allowing the column to shift rightward."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "In the mixed reference $C5, which part stays locked when you drag the formula across columns and rows?",
                    options: ["Only Row 5", "Only Column C", "Both Column C and Row 5", "Neither"],
                    correctIndex: 1,
                    explanation: "The $ sign is placed directly before C, locking Column C while Row 5 remains free to change."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 3: PROFESSIONAL FORMATTING
    // =========================================================================
    {
        moduleTitle: "3. Professional Formatting",
        track: "BASICS",
        lessons: [
            {
                id: "ex_format_painter",
                title: "Colors, Borders & Format Painter",
                track: "BASICS",
                intro: "Clean visual styling turns raw numbers into an executive report. Always apply <strong>All Borders</strong> before printing, because Excel's default grey gridlines do not show up on paper.",
                sections: [
                    {
                        heading: "Double-Click Format Painter Trick",
                        bullets: [
                            "<strong>Single-click</strong> Format Painter: copies styling (font, fill color, borders, currency format) to ONE target cell/range.",
                            "<strong>Double-click</strong> Format Painter: locks the brush ON so you can paint 10 different cells in a row! Press <code>Esc</code> when finished."
                        ],
                        tip: "Use <strong>Ctrl + B</strong> (Bold), <strong>Alt + H, B, A</strong> (All Borders), and light pastel header fills so black text stays readable when printed in black & white."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "How do you apply Format Painter to MULTIPLE separate ranges without clicking the brush icon again each time?",
                    options: [
                        "Right-click the Format Painter icon",
                        "Double-click the Format Painter icon (and press Esc when done)",
                        "Hold Shift while typing",
                        "Format Painter only works once"
                    ],
                    correctIndex: 1,
                    explanation: "Double-clicking Format Painter keeps it active until you press Esc or click it again."
                }
            },
            {
                id: "ex_number_formats",
                title: "Number Formats (₹ Currency, %, Dates)",
                track: "BASICS",
                intro: "Never type <code>Rs. 4500</code> manually into a cell! Typing letters turns the number into text, which breaks <code>=SUM()</code>. Instead, type plain <code>4500</code> and apply a <strong>Currency Number Format</strong>.",
                sections: [
                    {
                        heading: "How Formatting Changes Display (Not the Real Value)",
                        table: {
                            headers: ["You Type", "Number Format Applied", "Displayed As", "Math Still Works?"],
                            rows: [
                                ["<code>4500</code>", "Currency (₹ Indian)", "<code>₹ 4,500.00</code>", "✅ Yes (stored as 4500)"],
                                ["<code>0.85</code>", "Percentage (<code>Ctrl+Shift+%</code>)", "<code>85%</code>", "✅ Yes (stored as 0.85)"],
                                ["<code>2026-12-26</code>", "Custom <code>dd-mmm-yyyy</code>", "<code>26-Dec-2026</code>", "✅ Yes (stored as date serial)"]
                            ]
                        },
                        tip: "Seeing <code>######</code> inside a cell? That's NOT an error—it simply means the column is too narrow to display the formatted number or date! Double-click the column edge to auto-fit."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Why does Excel display ###### in a cell containing a date or currency amount?",
                    options: [
                        "The formula has a syntax error",
                        "The column is too narrow to fit the formatted number",
                        "The file is corrupted",
                        "The number is negative"
                    ],
                    correctIndex: 1,
                    explanation: "Widening the column (double-clicking its right header border) fixes ###### immediately."
                }
            },
            {
                id: "ex_wrap_print",
                title: "Wrap Text, Freeze Panes & Print Scaling",
                track: "BASICS",
                intro: "Before sharing or printing a wide sheet, three layout tools prevent cut-off sentences and split pages: <strong>Wrap Text</strong>, <strong>Freeze Top Row</strong>, and <strong>Fit All Columns on One Page</strong>.",
                sections: [
                    {
                        heading: "3 Must-Do Print & Layout Checks",
                        bullets: [
                            "<strong>Wrap Text (<code>Alt + H, W</code>):</strong> Stacks long headers neatly onto 2 lines inside a cell instead of stretching the column huge.",
                            "<strong>Freeze Top Row (View → Freeze Panes):</strong> Keeps Row 1 headers pinned at the top while scrolling through hundreds of student rows.",
                            "<strong>Fit All Columns on One Page (Ctrl + P → Scaling):</strong> Stops the last 2 columns from spilling onto a separate blank page."
                        ]
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Which keyboard shortcut opens Print Preview & Page Scaling settings?",
                    template: `Press Ctrl + ___0___ to open Print settings.`,
                    answers: ["P"],
                    hint: "P stands for Print."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 4: ESSENTIAL MATH & STATISTICAL FUNCTIONS
    // =========================================================================
    {
        moduleTitle: "4. Math & Conditional Functions",
        track: "FORMULAS",
        lessons: [
            {
                id: "ex_sum_avg_minmax",
                title: "SUM, AVERAGE, MIN & MAX",
                track: "FORMULAS",
                intro: "Functions are pre-built Excel formulas. Every function follows the same structure: <code>=FUNCTION_NAME(range)</code>.",
                sections: [
                    {
                        heading: "Class Marks Summary in 4 Formulas",
                        codeTitle: "Core Summary Functions",
                        code: `=SUM(C2:C6)      -- Total Theory marks of all 5 students
=AVERAGE(C2:C6)  -- Mean Theory mark
=MAX(C2:C6)      -- Highest Theory mark
=MIN(C2:C6)      -- Lowest Theory mark`,
                        output: `SUM(C2:C6)     --> 311
AVERAGE(C2:C6) --> 62.2
MAX(C2:C6)     --> 82  (Sneha Nayak)
MIN(C2:C6)     --> 35  (Bikash Swain)`,
                        dryRun: "All four functions automatically ignore blank cells and text headers inside the range."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Find the highest value in cells C2 through C6:",
                    template: `=___0___(C2:C6)`,
                    answers: ["MAX"],
                    hint: "Use the 3-letter function MAX."
                }
            },
            {
                id: "ex_count_family",
                title: "COUNT, COUNTA & COUNTBLANK",
                track: "FORMULAS",
                intro: "A classic exam question is the difference between <code>COUNT</code> and <code>COUNTA</code>: <code>COUNT</code> counts <strong>numbers only</strong>, whereas <code>COUNTA</code> counts <strong>all non-empty cells</strong> (names, text, and numbers).",
                sections: [
                    {
                        heading: "Counting Students vs Pending Fees",
                        codeTitle: "Counting Functions on A2:E6",
                        code: `=COUNT(A2:A6)       -- Names are text, NOT numbers!
=COUNTA(A2:A6)      -- Total students listed
=COUNT(E2:E6)       -- Students who paid fees (numbers)
=COUNTBLANK(E2:E6)  -- Students with empty/pending Fee cell`,
                        output: `COUNT(A2:A6)      --> 0  (Text is ignored by COUNT!)
COUNTA(A2:A6)     --> 5  (5 student names)
COUNT(E2:E6)      --> 4  (4 fee payments recorded)
COUNTBLANK(E2:E6) --> 1  (Bikash's fee cell E6 is blank)`,
                        dryRun: "Notice how <code>COUNT(A2:A6)</code> returns <code>0</code> because column A holds names! Always use <code>COUNTA</code> to count text entries."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Count how many student names are filled in A2:A50:",
                    template: `=___0___(A2:A50)`,
                    answers: ["COUNTA"],
                    hint: "Use COUNTA (Count All non-empty cells) for text."
                }
            },
            {
                id: "ex_sumif_countif",
                title: "Conditional Math: SUMIF, COUNTIF & AVERAGEIF",
                track: "FORMULAS",
                intro: "Need to sum fees ONLY for PGDCA students, or count how many students scored above 70? Add <code>IF</code> to the end of <code>SUM</code>, <code>COUNT</code>, or <code>AVERAGE</code>!",
                sections: [
                    {
                        heading: "Single-Condition Summaries",
                        codeTitle: "SUMIF & COUNTIF Examples",
                        code: `-- 1. Count how many students are in PGDCA
=COUNTIF(B2:B6, "PGDCA")

-- 2. Total Fees collected ONLY from PGDCA students
=SUMIF(B2:B6, "PGDCA", E2:E6)

-- 3. Average Theory marks for students scoring >= 60
=AVERAGEIF(C2:C6, ">=60")`,
                        output: `COUNTIF(B2:B6, "PGDCA")        --> 3
SUMIF(B2:B6, "PGDCA", E2:E6)   --> 9000  (4500 + 4500 + blank)
AVERAGEIF(C2:C6, ">=60")       --> 74.67 ((78+64+82)/3)`,
                        dryRun: "In <code>SUMIF(criteria_range, criteria, sum_range)</code>, Excel checks <code>B2:B6</code> for <code>\"PGDCA\"</code>, and sums the matching rows from <code>E2:E6</code>.",
                        tip: "Always wrap text criteria and comparison operators like <code>\"&gt;=60\"</code> inside double quotes!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Count how many students in B2:B6 are enrolled in 'DCA':",
                    template: `=___0___(B2:B6, "___1___")`,
                    answers: ["COUNTIF", "DCA"],
                    hint: "Use COUNTIF(range, \"DCA\")."
                }
            },
            {
                id: "ex_sumifs_countifs",
                title: "Multiple Conditions: SUMIFS & COUNTIFS",
                track: "FORMULAS",
                intro: "When you have 2 or more filters (e.g., Course is <code>PGDCA</code> <strong>AND</strong> Theory marks <code>&gt;= 50</code>), use the plural versions: <code>SUMIFS</code> and <code>COUNTIFS</code>.",
                sections: [
                    {
                        heading: "Notice the Argument Order Difference in SUMIFS!",
                        text: "In <code>SUMIF</code>, the <code>sum_range</code> comes <em>last</em>. In <code>SUMIFS</code>, the <strong><code>sum_range</code> comes FIRST</strong>!",
                        codeTitle: "SUMIFS & COUNTIFS",
                        code: `-- Sum Fees (E2:E6) where Course is PGDCA AND Theory >= 50
=SUMIFS(E2:E6, B2:B6, "PGDCA", C2:C6, ">=50")

-- Count DCA students who scored at least 70 in Theory
=COUNTIFS(B2:B6, "DCA", C2:C6, ">=70")`,
                        output: `SUMIFS(...)   --> 9000  (Aarav 4500 + Rohan 4500)
COUNTIFS(...) --> 1     (Only Sneha: DCA & Theory 82)`,
                        dryRun: "Both conditions must be TRUE on the exact same row for that row to be counted or summed."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "In =SUMIFS(sum_range, criteria_range1, criteria1, ...), which argument goes FIRST?",
                    options: ["criteria1", "criteria_range1", "sum_range", "The sheet name"],
                    correctIndex: 2,
                    explanation: "Unlike SUMIF, SUMIFS always puts sum_range as the very first argument so you can add unlimited criteria pairs after it."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 5: LOGIC & TEXT FUNCTIONS
    // =========================================================================
    {
        moduleTitle: "5. Logic & Text Functions",
        track: "FORMULAS",
        lessons: [
            {
                id: "ex_if_ifs_and_or",
                title: "IF, IFS, AND & OR (Automated Grading)",
                track: "FORMULAS",
                intro: "<code>IF</code> lets Excel make decisions automatically: <code>=IF(condition, value_if_true, value_if_false)</code>. Combine with <code>AND</code>/<code>OR</code> or use modern <code>IFS</code> for multi-grade report cards.",
                sections: [
                    {
                        heading: "Pass/Fail & Multi-Grade Marksheet",
                        codeTitle: "IF, AND & IFS Formulas",
                        code: `-- 1. Pass only if Theory >= 40 AND Practical >= 10
=IF(AND(C2>=40, D2>=10), "Pass", "Fail")

-- 2. Assign Grade based on Total Marks in F2 (no messy nested IFs!)
=IFS(F2>=90, "A+", F2>=75, "A", F2>=60, "B", TRUE, "C")`,
                        output: `Aarav (Theory 78, Practical 18, Total 96)  --> Pass | Grade A+
Bikash (Theory 35, Practical 12, Total 47) --> Fail | Grade C`,
                        dryRun: "In <code>IFS</code>, adding <code>TRUE, \"C\"</code> at the end acts as a clean fallback <em>Else</em> rule so no student ever gets an <code>#N/A</code> error."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Show \"Pass\" if cell F2 is 50 or above, otherwise show \"Fail\":",
                    template: `=___0___(F2>=50, "___1___", "Fail")`,
                    answers: ["IF", "Pass"],
                    hint: "Syntax is =IF(condition, \"Pass\", \"Fail\")."
                }
            },
            {
                id: "ex_iferror",
                title: "Hiding Ugly Errors with IFERROR",
                track: "FORMULAS",
                intro: "Nothing makes a report look worse than <code>#DIV/0!</code> or <code>#N/A</code> errors. Wrap any risky formula inside <code>IFERROR(formula, fallback_value)</code> to show a clean dash, <code>0</code>, or friendly message instead.",
                sections: [
                    {
                        heading: "Clean Percentage & Lookup Protection",
                        codeTitle: "iferror_demo.xlsx",
                        code: `-- Prevents #DIV/0! if total classes (B2) is 0
=IFERROR(A2/B2, 0)

-- Prevents #N/A if a student ID isn't found
=IFERROR(VLOOKUP(G2, A2:E6, 2, FALSE), "Not Enrolled")`,
                        output: `If B2 = 0   --> displays 0 instead of #DIV/0!
If ID fails --> displays "Not Enrolled" instead of #N/A`,
                        dryRun: "If the inner formula succeeds, <code>IFERROR</code> shows its normal result. If it produces any Excel error, <code>IFERROR</code> substitutes your fallback value."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Wrap A2/B2 so it returns 0 instead of #DIV/0! when B2 is empty:",
                    template: `=___0___(A2/B2, ___1___)`,
                    answers: ["IFERROR", "0"],
                    hint: "Use IFERROR(value, 0)."
                }
            },
            {
                id: "ex_text_funcs",
                title: "Text Cleanup: TRIM, PROPER, CONCAT & LEFT/MID/RIGHT",
                track: "FORMULAS",
                intro: "Imported data is often messy: extra spaces like <code>\"  rahul   sharma \"</code> or all-lowercase names. Excel's text functions clean thousands of rows in one formula.",
                sections: [
                    {
                        heading: "Everyday Text Formulas",
                        codeTitle: "text_cleaning.xlsx",
                        code: `=TRIM(PROPER("  rahul   sharma "))   -- Fixes spaces & capitalization
=LEFT("PGDCA-2026", 5)               -- First 5 characters
=RIGHT("PGDCA-2026", 4)              -- Last 4 characters
=MID("PGDCA-2026", 7, 4)             -- 4 chars starting at position 7
=CONCAT(A2, " (", B2, ")")           -- Combines Name and Course`,
                        output: `TRIM(PROPER(...))   --> "Rahul Sharma"
LEFT("PGDCA-2026",5)--> "PGDCA"
RIGHT("PGDCA-2026",4)--> "2026"
CONCAT(...)         --> "Aarav Das (PGDCA)"`,
                        dryRun: "<code>TRIM</code> removes extra leading, trailing, and double middle spaces. <code>PROPER</code> capitalizes the first letter of every word."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Remove extra spaces from cell A2 and convert it to Title Case:",
                    template: `=___0___(___1___(A2))`,
                    answers: ["TRIM", "PROPER"],
                    hint: "Combine TRIM and PROPER."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 6: LOOKUP FUNCTIONS
    // =========================================================================
    {
        moduleTitle: "6. VLOOKUP, INDEX/MATCH & XLOOKUP",
        track: "FORMULAS",
        lessons: [
            {
                id: "ex_vlookup",
                title: "VLOOKUP (Exact Match Search)",
                track: "FORMULAS",
                intro: "<code>VLOOKUP</code> searches vertically down the <strong>first (leftmost) column</strong> of a table, finds your lookup value, and returns a matching value from any column to the right.",
                sections: [
                    {
                        heading: "The 4 Arguments of VLOOKUP",
                        codeTitle: "vlookup_exact.xlsx",
                        code: `=VLOOKUP("Priya Sahu", A2:E6, 5, FALSE)`,
                        output: `Result: 3000  (Priya Sahu's Fee from Column 5 / E)`,
                        dryRun: "1. <code>\"Priya Sahu\"</code>: what to search for.<br>2. <code>A2:E6</code>: the table (Name MUST be in the 1st column A!).<br>3. <code>5</code>: return from the 5th column (A=1, B=2, C=3, D=4, E=5).<br>4. <code>FALSE</code> (or <code>0</code>): require an <strong>Exact Match</strong>!",
                        tip: "Always pass <code>FALSE</code> (or <code>0</code>) as the 4th argument for IDs, Names, and Roll Numbers—omitting it triggers Approximate Match and returns wrong rows!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Look up cell G2 inside A2:E6, return Column 3 (Theory), and require an Exact Match:",
                    template: `=___0___(G2, A2:E6, 3, ___1___)`,
                    answers: ["VLOOKUP", "FALSE"],
                    hint: "Use VLOOKUP with FALSE as the 4th argument."
                }
            },
            {
                id: "ex_index_match",
                title: "INDEX + MATCH (Flexible Left-or-Right Lookup)",
                track: "FORMULAS",
                intro: "<code>VLOOKUP</code> has two big limits: it cannot look to the <em>left</em>, and inserting a new column breaks its hardcoded column number (<code>5</code>). Combining <code>INDEX</code> and <code>MATCH</code> solves both forever!",
                sections: [
                    {
                        heading: "How INDEX and MATCH Team Up",
                        codeTitle: "index_match.xlsx",
                        code: `-- Step 1: MATCH finds which row "Sneha Nayak" is in (Row 4 of A2:A6)
=MATCH("Sneha Nayak", A2:A6, 0)

-- Step 2: INDEX fetches item #4 from Theory marks (C2:C6)
=INDEX(C2:C6, MATCH("Sneha Nayak", A2:A6, 0))`,
                        output: `MATCH returns: 4
INDEX(C2:C6, 4) returns: 82`,
                        dryRun: "Because <code>C2:C6</code> and <code>A2:A6</code> are independent ranges, you can look up a column to the left, right, or even on another sheet—and inserting columns won't break it!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Why do analysts prefer INDEX + MATCH over VLOOKUP?",
                    options: [
                        "INDEX + MATCH can look both left and right, and won't break when columns are inserted",
                        "VLOOKUP cannot search text",
                        "INDEX + MATCH only works on numbers",
                        "VLOOKUP is only for Mac"
                    ],
                    correctIndex: 0,
                    explanation: "INDEX/MATCH works in any direction and references the return column directly instead of counting column numbers."
                }
            },
            {
                id: "ex_xlookup",
                title: "XLOOKUP (The Modern All-in-One Upgrade)",
                track: "FORMULAS",
                intro: "Available in Excel 2021 and Microsoft 365, <code>XLOOKUP</code> replaces VLOOKUP, HLOOKUP, and INDEX/MATCH with one clean, exact-match-by-default formula that even has built-in error text!",
                sections: [
                    {
                        heading: "Clean 4-Argument XLOOKUP",
                        codeTitle: "xlookup_modern.xlsx",
                        code: `=XLOOKUP(G2, A2:A6, E2:E6, "Student Not Found")`,
                        output: `If G2 = "Rohan Panda" --> returns 4500
If G2 = "Unknown"     --> returns "Student Not Found" (no #N/A!)`,
                        dryRun: "1. <code>G2</code>: what to find.<br>2. <code>A2:A6</code>: where to search.<br>3. <code>E2:E6</code>: what to return.<br>4. <code>\"Student Not Found\"</code>: optional clean message if missing (no need to wrap in <code>IFERROR</code>!)."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Use XLOOKUP to search G2 in A2:A6 and return the matching Course from B2:B6:",
                    template: `=___0___(G2, A2:A6, ___1___)`,
                    answers: ["XLOOKUP", "B2:B6"],
                    hint: "Syntax is =XLOOKUP(lookup_value, lookup_array, return_array)."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 7: DATA ANALYSIS, TABLES & CONDITIONAL FORMATTING
    // =========================================================================
    {
        moduleTitle: "7. Tables, Filters & Conditional Format",
        track: "ANALYSIS",
        lessons: [
            {
                id: "ex_sort_filter",
                title: "Multi-Level Sort & AutoFilter",
                track: "ANALYSIS",
                intro: "<strong>Sorting</strong> rearranges your entire dataset (e.g., highest marks first, or alphabetical A–Z). <strong>Filtering</strong> temporarily hides rows you don't want to see without deleting them.",
                sections: [
                    {
                        heading: "Sorting Safely Without Mixing Up Rows",
                        bullets: [
                            "<strong>Never select just 1 column to sort!</strong> Click a single cell inside your table and press <code>Data → Sort</code> so Excel keeps each student's Name, Course, and Marks glued together.",
                            "<strong>Multi-Level Sort:</strong> Sort first by <code>Course (A–Z)</code>, then click <em>Add Level</em> → <code>Theory (Largest to Smallest)</code> to rank toppers inside each course.",
                            "<strong>Toggle AutoFilter:</strong> Press <code>Ctrl + Shift + L</code> to turn dropdown filter arrows on/off instantly."
                        ],
                        tip: "Want to sum ONLY the visible filtered rows? Use <code>=SUBTOTAL(9, E2:E6)</code> instead of <code>=SUM(E2:E6)</code>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Which shortcut turns Excel AutoFilter arrows on and off?",
                    template: `Ctrl + Shift + ___0___`,
                    answers: ["L"],
                    hint: "It is Ctrl + Shift + L."
                }
            },
            {
                id: "ex_tables_dups",
                title: "Excel Tables (Ctrl+T) & Remove Duplicates",
                track: "ANALYSIS",
                intro: "Pressing <strong>Ctrl + T</strong> upgrades a plain range into a smart <strong>Excel Table</strong>—giving you automatic banded colors, instant Total Row dropdowns, and formulas that auto-expand whenever you add a new student at the bottom!",
                sections: [
                    {
                        heading: "Why Office Analysts Always Use Ctrl+T Tables",
                        bullets: [
                            "<strong>Auto-Expanding Formulas & Charts:</strong> Add Row 7, and every chart, PivotTable, and formula automatically includes Row 7.",
                            "<strong>Structured References:</strong> Readable formulas like <code>=SUM(Students[Fee])</code> instead of <code>=SUM(E2:E6)</code>.",
                            "<strong>Remove Duplicates:</strong> Go to <code>Table Design → Remove Duplicates</code> (or <code>Data → Remove Duplicates</code>) to strip accidental duplicate entries cleanly.",
                            "<strong>Convert Back to Range:</strong> Need a plain range again? Click <code>Table Design → Convert to Range</code>."
                        ]
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Which keyboard shortcut converts a regular data range into a smart Excel Table?",
                    template: `Ctrl + ___0___`,
                    answers: ["T"],
                    hint: "T stands for Table."
                }
            },
            {
                id: "ex_cond_rules",
                title: "Conditional Formatting: Highlight & Top/Bottom Rules",
                track: "ANALYSIS",
                intro: "<strong>Conditional Formatting</strong> automatically paints cells based on their values—so failing scores, overdue fees, or Top 10 performers jump off the screen immediately.",
                sections: [
                    {
                        heading: "Most Useful Rules (Home → Conditional Formatting)",
                        table: {
                            headers: ["Rule Category", "Example Use Case"],
                            rows: [
                                ["<strong>Highlight Cells → Less Than</strong>", "Turn marks <code>&lt; 40</code> light red automatically"],
                                ["<strong>Highlight Cells → Text That Contains</strong>", "Highlight every <code>\"Absent\"</code> cell in attendance sheets"],
                                ["<strong>Highlight Cells → Duplicate Values</strong>", "Spot duplicate Roll Numbers or phone numbers instantly"],
                                ["<strong>Top/Bottom Rules → Top 10% / Above Average</strong>", "Highlight top-scoring students in green"]
                            ]
                        },
                        tip: "Need to edit or delete a rule later? Go to <code>Home → Conditional Formatting → Manage Rules</code>."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which Conditional Formatting rule instantly flags repeated phone numbers or Roll Numbers in a list?",
                    options: ["Data Bars", "Highlight Cells Rules → Duplicate Values", "Color Scales", "Top 10 Items"],
                    correctIndex: 1,
                    explanation: "Duplicate Values highlights any value appearing more than once in the selected range."
                }
            },
            {
                id: "ex_databars_scales",
                title: "Visual Dashboards: Data Bars, Color Scales & Icon Sets",
                track: "ANALYSIS",
                intro: "Turn plain numeric columns into instant mini-visualizations without even creating a separate chart!",
                sections: [
                    {
                        heading: "3 One-Click Visualizers",
                        bullets: [
                            "<strong>Data Bars:</strong> Draws proportional progress bars inside cells (great for comparing marks or monthly sales).",
                            "<strong>Color Scales (Heatmaps):</strong> Shades high values dark green, middle values yellow, and low values red automatically.",
                            "<strong>Icon Sets:</strong> Places traffic lights (🟢🟡🔴), checkmarks (✅❌), or trend arrows (⬆️⬇️) next to numbers."
                        ]
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which Conditional Formatting option adds green/yellow/red traffic lights or up/down arrows inside cells?",
                    options: ["Icon Sets", "Data Bars", "Format Painter", "Freeze Panes"],
                    correctIndex: 0,
                    explanation: "Icon Sets display visual symbols like arrows, traffic lights, and checkmarks based on thresholds."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 8: CHARTS & PIVOTTABLES
    // =========================================================================
    {
        moduleTitle: "8. Charts, PivotTables & Capstone",
        track: "ANALYSIS",
        lessons: [
            {
                id: "ex_charts",
                title: "Excel Charts: Column, Bar, Line & Pie",
                track: "ANALYSIS",
                intro: "Charts turn rows of numbers into instant visual stories. Select your labels + numbers and press <strong>Alt + F1</strong> to drop a chart straight onto your sheet.",
                sections: [
                    {
                        heading: "Which Chart Should You Pick?",
                        table: {
                            headers: ["Chart Type", "Best Used For"],
                            rows: [
                                ["<strong>Column / Bar Chart</strong>", "Comparing categories side-by-side (e.g., Marks per Student or Sales per City)"],
                                ["<strong>Line Chart</strong>", "Showing trends over time (e.g., Monthly Admissions Jan–Dec)"],
                                ["<strong>Pie Chart</strong>", "Showing parts of a 100% whole (best with 5 or fewer slices, e.g., PGDCA vs DCA share)"],
                                ["<strong>Stacked Column</strong>", "Comparing totals AND their sub-parts (e.g., Theory + Practical stacked per student)"]
                            ]
                        },
                        tip: "Click the green <strong>+</strong> button beside any selected chart to quickly add <strong>Data Labels</strong>, <strong>Chart Title</strong>, and clean <strong>Axis Titles</strong>."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which chart is BEST for tracking monthly institute admissions from January to December?",
                    options: ["Pie Chart", "Line Chart", "Radar Chart", "Scatter Plot"],
                    correctIndex: 1,
                    explanation: "Line charts clearly visualize trends and growth over continuous time periods."
                }
            },
            {
                id: "ex_pivottables",
                title: "PivotTables & Slicers (3-Second Summaries)",
                track: "ANALYSIS",
                intro: "A <strong>PivotTable</strong> summarizes thousands of messy rows into an interactive summary report with zero formulas—just drag and drop field names into 4 boxes!",
                sections: [
                    {
                        heading: "The 4 PivotTable Areas",
                        table: {
                            headers: ["Pivot Area", "What You Drop Here", "Example"],
                            rows: [
                                ["<strong>Rows</strong>", "Categories down the left", "<code>Course</code> (PGDCA, DCA)"],
                                ["<strong>Columns</strong>", "Sub-categories across the top", "<code>Month</code> or <code>Status</code>"],
                                ["<strong>Values</strong>", "Numbers to Sum / Count / Average", "<code>Sum of Fee</code>, <code>Avg of Theory</code>"],
                                ["<strong>Filters / Slicers</strong>", "Interactive clickable filter buttons", "<code>City</code> or <code>Batch Year</code>"]
                            ]
                        },
                        codeTitle: "PivotTable Output Preview (Course-Wise Summary)",
                        code: `Rows: Course  |  Values: Count of Name, Sum of Fee, Average of Theory`,
                        output: `Row Labels   | Count of Name | Sum of Fee (₹) | Avg of Theory
-------------+---------------+----------------+--------------
DCA          |             2 |          6,000 |          73.0
PGDCA        |             3 |          9,000 |          55.0
-------------+---------------+----------------+--------------
Grand Total  |             5 |         15,000 |          62.2`,
                        dryRun: "Insert → PivotTable (<code>Alt + N, V</code>), drag <code>Course</code> to Rows and <code>Fee</code> to Values. Remember: after editing source data, right-click the PivotTable and click <strong>Refresh</strong>!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "After updating a number in your original source data table, how do you make a PivotTable show the updated total?",
                    options: [
                        "Delete and rebuild the PivotTable from scratch",
                        "Right-click the PivotTable and click Refresh (or Alt + F5)",
                        "Press Ctrl + S",
                        "Change the font color"
                    ],
                    correctIndex: 1,
                    explanation: "PivotTables cache their data for speed, so clicking Refresh (Alt + F5) updates all totals immediately."
                }
            },
            {
                id: "ex_capstone",
                title: "Capstone Lab: Complete Automated Marksheet",
                track: "FORMULAS",
                intro: "Combine everything you learned into one real-world office template! Here are the 5 exact formulas that automate an entire Excellent Institute Marksheet in Columns F through I:",
                sections: [
                    {
                        heading: "5 Production Formulas (Enter in Row 2, Double-Click Fill Handle Down!)",
                        codeTitle: "Automated Marksheet Formulas",
                        code: `Cell F2 (Total Marks)  : =SUM(C2:D2)
Cell G2 (Percentage)   : =F2/100
Cell H2 (Result)       : =IF(AND(C2>=40, D2>=10), "PASS", "FAIL")
Cell I2 (Grade)        : =IFS(H2="FAIL","F", F2>=90,"A+", F2>=75,"A", F2>=60,"B", TRUE,"C")
Cell J2 (Class Rank)   : =RANK.EQ(F2, $F$2:$F$6)`,
                        output: `Student      | Total (F) | % (G) | Result (H) | Grade (I) | Rank (J)
-------------+-----------+-------+------------+-----------+---------
Aarav Das    |        96 |   96% | PASS       | A+        |        2
Sneha Nayak  |        99 |   99% | PASS       | A+        |        1
Priya Sahu   |        84 |   84% | PASS       | A         |        3
Rohan Panda  |        68 |   68% | PASS       | B         |        4
Bikash Swain |        47 |   47% | FAIL       | F         |        5`,
                        dryRun: "Notice <code>$F$2:$F$6</code> inside <code>RANK.EQ</code> uses absolute dollar locks so every student's total is ranked against the exact same full class list!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Lock the class range F2:F6 inside RANK.EQ so dragging Row 2 down works for every student:",
                    template: `=RANK.EQ(F2, ___0___:___1___)`,
                    answers: ["$F$2", "$F$6"],
                    hint: "Add $ signs to lock both start ($F$2) and end ($F$6)."
                }
            }
        ]
    }
];
