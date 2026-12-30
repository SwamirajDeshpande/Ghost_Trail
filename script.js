
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", showInstance);

function showInstance() {
    document.querySelector(".hero").innerHTML = `
        <p class="tag">// INVESTIGATION INITIALIZED</p>
        <h1>INSTANCE <span>FOUND</span></h1>

        <p class="subtitle">
            A terminated instance has left behind unexpected traces.
        </p>

        <div class="mission">
            <h3>INSTANCE RECORD #001</h3>
            <p>Instance ID: i-0x7GHOST92</p>
            <p>Status: TERMINATED</p>
            <p>Owner: UNKNOWN</p>
            <p>Last Activity: ACCESS_REVOKED</p>
            <br>
            <p>Recovery Note: Check what remains after deletion.</p>
        </div>

        <button onclick="showLogs()">VIEW SERVER LOGS →</button>
    `;
}

function showLogs() {
    document.querySelector(".hero").innerHTML = `
        <p class="tag">// FORENSIC ANALYSIS</p>
        <h1>SERVER <span>LOGS</span></h1>

        <p class="subtitle">
            Recovered activity records from the terminated instance.
        </p>


        <div class="mission">
        <h3>system_activity.log</h3>

            <p>[01:12:04] BOOT_COMPLETE | PID: 104</p>
            <p>[01:14:22] STORAGE_AUTH | PID: 66</p>
            <p>[01:18:09] CACHE_CLEARED | PID: 203</p>
            <p>[01:21:45] STORAGE_ARCHIVE | PID: 65</p>
            <p>[01:25:11] INTEGRITY_CHECK | PID: 67</p>
            <p>[01:29:33] STORAGE_LINK | PID: 75</p>
            <p>[01:34:18] INSTANCE_SHUTDOWN | PID: 85</p>
            <p>[01:38:52] STORAGE_ACCESS | PID: 80</p>
            <p>[01:41:03] SESSION_CLOSED | PID: 301</p>
            <p>[01:44:17] LOG_ARCHIVED | PID: 402</p>
        </div>

        <p class="footer-text">
            <h5>Storage operations retain their original character identifiers.</h5>
        </p>


        <button onclick="showSystemFiles()">EXPLORE SYSTEM FILES →</button>
    `;
}

function showSystemFiles() {
    document.querySelector(".hero").innerHTML = `
        <p class="tag">// RECOVERED SYSTEM DIRECTORY</p>

        <h1>SYSTEM <span>FILES</span></h1>

        <div class="mission">
            <h3>/system/char-map</h3>

            <p>LEGACY CHARACTER REFERENCE</p>
            <p>-----------------------------</p>
            <p>A = 65 &nbsp; B = 66 &nbsp; C = 67</p>
            <p>D = 68 &nbsp; E = 69 &nbsp; F = 70</p>
            <p>G = 71 &nbsp; H = 72 &nbsp; I = 73</p>
            <p>J = 74 &nbsp; K = 75 &nbsp; L = 76</p>
            <p>M = 77 &nbsp; N = 78 &nbsp; O = 79</p>
            <p>P = 80 &nbsp; Q = 81 &nbsp; R = 82</p>
            <p>S = 83 &nbsp; T = 84 &nbsp; U = 85</p>
            <p>V = 86 &nbsp; W = 87 &nbsp; X = 88</p>
            <p>Y = 89 &nbsp; Z = 90</p>
        </div>

        <p class="footer-text">
            LEGACY MODULE RECOVERED
        </p>

        <button onclick="showLogs()">← RETURN TO SERVER LOGS</button>

        <button onclick="showBackupAccess()">
            ACCESS BACKUP DIRECTORY →
        </button>
    `;

}

function showHint() {
    document.getElementById("hint").innerHTML = `
        <div class="mission">
            <h3>INVESTIGATION HINT</h3>
            <p>Some numbers represent characters.
            Look into ASCII decimal codes.</p>
        </div>
    `;
}

function showBackupAccess() {
    document.querySelector(".hero").innerHTML = `
        <p class="tag">// RECOVERED STORAGE DIRECTORY</p>

        <h1>BACKUP <span>ACCESS</span></h1>

        <p class="subtitle">
            An archived backup was discovered on the terminated instance.
        </p>

        <div class="mission">
            <h3>BACKUP_SERVER_01</h3>
            <p>Status: LOCKED</p>
            <p>Encryption: LEGACY</p>
            <p>Access: RESTRICTED</p>
            <br>
            <p>Enter the recovery keyword to continue.</p>
        </div>

        <input type="text" id="backupKey" placeholder="Enter recovery keyword">

        <button onclick="unlockBackup()">UNLOCK BACKUP →</button>

        <p id="backupMessage"></p>
    `;
}

function unlockBackup() {
    const key = document.getElementById("backupKey").value.trim();

    if (key.toUpperCase() === "BACKUP") {
        showRepository();
    } else {
        document.getElementById("backupMessage").textContent =
            "ACCESS DENIED: INVALID RECOVERY KEY";
    }
}

function showRepository() {
    document.querySelector(".hero").innerHTML = `
        <p class="tag">// BACKUP SUCCESSFULLY RECOVERED</p>

        <h1>BACKUP <span>REPOSITORY</span></h1>

        <p class="subtitle">
            Available files recovered from the terminated instance.
        </p>

        <div class="mission">
            <h3>BACKUP FILE MANIFEST</h3>

            <div class="file-entry" onclick="openFile('system')">
                <span class="file-name">system_report.txt</span>
                <span class="file-status">ACTIVE</span>
            </div>

            <div class="file-entry" onclick="openFile('recovery')">
                <span class="file-name">recovery_data.txt</span>
                <span class="file-status">ACTIVE</span>
            </div>

            <div class="file-entry" onclick="openFile('admin')">
                <span class="file-name">admin_record.txt</span>
                <span class="file-status file-deleted">DELETED</span>
            </div>

            <div class="file-entry" onclick="openFile('instance')">
                <span class="file-name">instance_backup.txt</span>
                <span class="file-status">ACTIVE</span>
            </div>
        </div>

        <p class="footer-text">
            FOUR RECORDS IDENTIFIED. ONE RECORD DELETED.
        </p>

        <div id="fileViewer"></div>
    `;
}

function openFile(file) {
    const viewer = document.getElementById("fileViewer");

    const files = {
        system: `
SYSTEM REPORT
-------------------------
Instance: i-0x7GHOST92
Status: TERMINATED
Storage: PARTIALLY RECOVERED
System Integrity: UNKNOWN
        `,

        recovery: `
            NOTICE:

            The deletion process was incomplete.

            Some records were moved to the legacy
            recovery storage.

            Original filenames may not have been preserved.

            Recovery reference: AR-07

            `,

        instance: `
INSTANCE BACKUP
-------------------------
Instance ID: i-0x7GHOST92
Backup Status: ACTIVE
Archive Status: UNKNOWN
Recovery Status: PENDING
        `
    };

    viewer.innerHTML = `
        <div class="file-content">${files[file]}</div>
        <button onclick="closeFile()">CLOSE FILE</button>
    `;

    if (file === "recovery") {
        viewer.innerHTML += `
        <button onclick="showArchive()">
            EXPLORE LEGACY RECOVERY STORAGE →
        </button>
    `;
    }


    viewer.scrollIntoView({ behavior: "smooth" });
}

function closeFile() {
    document.getElementById("fileViewer").innerHTML = "";
}

function showArchive() {
    document.querySelector(".hero").innerHTML = `
        <p class="tag">// LEGACY STORAGE DISCOVERED</p>

        <h1>RECOVERY <span>ARCHIVE</span></h1>

        <p class="subtitle">
            Archived records recovered from legacy storage.
        </p>

        <div class="mission">
            <h3>/recovery/archive/</h3>

            <div class="file-entry" onclick="openArchiveFile('AR-05')">
                <span class="file-name">AR-05.dat</span>
                <span class="file-status">ARCHIVED</span>
            </div>

            <div class="file-entry" onclick="openArchiveFile('AR-06')">
                <span class="file-name">AR-06.dat</span>
                <span class="file-status">ARCHIVED</span>
            </div>

            <div class="file-entry" onclick="openArchiveFile('AR-07')">
                <span class="file-name">AR-07.dat</span>
                <span class="file-status">ARCHIVED</span>
            </div>

            <div class="file-entry" onclick="openArchiveFile('AR-08')">
                <span class="file-name">AR-08.dat</span>
                <span class="file-status">ARCHIVED</span>
            </div>
        </div>

        <div id="archiveViewer"></div>

        <button onclick="showRepository()">
            ← RETURN TO REPOSITORY
        </button>
    `;
}

function openArchiveFile(file) {
    const viewer = document.getElementById("archiveViewer");

    const records = {
        "AR-05": `
ARCHIVE RECORD: AR-05
Status: RECOVERED
Original filename: cache_index.txt
No relevant administrative records found.
        `,

        "AR-06": `
ARCHIVE RECORD: AR-06
Status: RECOVERED
Original filename: system_trace.txt
No relevant administrative records found.
        `,

        "AR-07": `
RECOVERED RECORD

Original filename: admin_record.txt
Status: ARCHIVED

The final evidence was moved to:
classified_evidence.txt
        `,

        "AR-08": `
ARCHIVE RECORD: AR-08
Status: RECOVERED
Original filename: session_log.txt
No relevant administrative records found.
        `
    };

    viewer.innerHTML = `
        <div class="file-content">${records[file]}</div>
    `;

    if (file === "AR-07") {
        viewer.innerHTML += `
            <button onclick="showClassifiedEvidence()">
                OPEN CLASSIFIED EVIDENCE →
            </button>
        `;
    }

    viewer.scrollIntoView({ behavior: "smooth" });
}


function showClassifiedEvidence() {
    const viewer = document.getElementById("archiveViewer");

    viewer.innerHTML = `
        <p class="tag">// CLASSIFIED FILE RECOVERED</p>

        <div class="file-content">

CLASSIFIED RECORD
-------------------------

The final flag was never
stored in plain text.

Encoded Flag:

R0RHe1lvdV9mb3VuZF9naG9zdH0=

RECOVERY INSTRUCTIONS:

The flag is encoded using Base64.

Use the PowerShell environment
to restore the original flag.

Required command:

[System.Text.Encoding]::UTF8.GetString(
    [System.Convert]::FromBase64String(
        "PASTE_BASE64_HERE"
    )
)

Once recovered, return to the
Ghost Instance terminal.

        </div>

        <p class="footer-text">
            CLASSIFIED EVIDENCE RECOVERED
        </p>

        <button onclick="showArchive()">
            ← RETURN TO ARCHIVE
        </button>

        <button onclick="showFinalTerminal()">
            RETURN TO GHOST TERMINAL →
        </button>
    `;

    viewer.scrollIntoView({ behavior: "smooth" });
}


function showFinalTerminal() {
    document.querySelector(".hero").innerHTML = `
        <p class="tag">// FINAL RECOVERY AUTHENTICATION</p>

        <h1>GHOST <span>TERMINAL</span></h1>

        <p class="subtitle">
            Classified evidence recovered.
            Submit the restored flag to complete the investigation.
        </p>

        <div class="mission">
            <h3>GHOST INSTANCE RECOVERY TERMINAL</h3>
            <p>Evidence: RECOVERED</p>
            <p>Encoding: BASE64</p>
            <p>Recovery Status: COMPLETE</p>
            <br>
            <p>Enter recovered flag:</p>
        </div>

        <input
            type="text"
            id="finalFlag"
            placeholder="Enter recovered flag"
        >

        <button onclick="submitFinalFlag()">
            SUBMIT FLAG →
        </button>

        <p id="finalMessage"></p>
    `;
}


function submitFinalFlag() {
    const flag = document.getElementById("finalFlag").value.trim();

    if (flag === "GDG{You_found_ghost}") {
        document.querySelector(".hero").innerHTML = `
            <p class="tag">// INVESTIGATION COMPLETE</p>

            <h1>GHOST <span>FOUND</span></h1>

            <div class="mission">
                <h3>ACCESS GRANTED</h3>

                <p>Backup recovered successfully.</p>
                <p>Administrative record restored.</p>
                <p>Classified evidence decoded.</p>
                <br>
                <p>FLAG: GDG{You_found_ghost}</p>
            </div>

            <p class="footer-text">
                THE GHOST WAS NEVER REALLY GONE.
            </p>
        `;
    } else {
        document.getElementById("finalMessage").textContent =
            "ACCESS DENIED: INVALID FLAG.";
    }
}
