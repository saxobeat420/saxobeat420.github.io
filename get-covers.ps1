# get-covers.ps1
# Downloads the album art for the music page into images\albums\
# using Apple's public iTunes Search API (no account needed).
#
# How to run: right-click this file > "Run with PowerShell".
# If Windows blocks it, open PowerShell in this folder and type:
#   powershell -ExecutionPolicy Bypass -File .\get-covers.ps1
#
# Covers that already exist are skipped, so you can run it again safely,
# or delete one cover and run it again to retry just that one.
# At the end it writes covers-report.txt so you can check each match.

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$root = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }
$out  = Join-Path $root 'images\albums'
New-Item -ItemType Directory -Force -Path $out | Out-Null

# file name, what to search for, what the album name should start with
$albums = @(
  @('katy-perry--teenage-dream', 'Katy Perry Teenage Dream', 'Teenage Dream'),
  @('c418--minecraft-volume-alpha', 'C418 Minecraft Volume Alpha', 'Minecraft'),
  @('queen--a-night-at-the-opera', 'Queen A Night at the Opera', 'A Night at the Opera'),
  @('queen--the-works', 'Queen The Works', 'The Works'),
  @('queen--jazz', 'Queen Jazz', 'Jazz'),
  @('red-hot-chili-peppers--californication', 'Red Hot Chili Peppers Californication', 'Californication'),
  @('red-hot-chili-peppers--by-the-way', 'Red Hot Chili Peppers By the Way', 'By the Way'),
  @('supertramp--breakfast-in-america', 'Supertramp Breakfast in America', 'Breakfast in America'),
  @('gorillaz--demon-days', 'Gorillaz Demon Days', 'Demon Days'),
  @('arctic-monkeys--am', 'Arctic Monkeys AM', 'AM'),
  @('cage-the-elephant--melophobia', 'Cage the Elephant Melophobia', 'Melophobia'),
  @('tame-impala--currents', 'Tame Impala Currents', 'Currents'),
  @('empire-of-the-sun--walking-on-a-dream', 'Empire of the Sun Walking on a Dream', 'Walking on a Dream'),
  @('lost--bonhomme-pendu-chapitre-2', 'Lost Bonhomme pendu', 'Bonhomme pendu'),
  @('xxxtentacion--17', 'XXXTentacion 17', '17'),
  @('xxxtentacion--question-mark', 'XXXTentacion ?', '?'),
  @('juice-wrld--goodbye-good-riddance', 'Juice WRLD Goodbye Good Riddance', 'Goodbye'),
  @('kanye-west--graduation', 'Kanye West Graduation', 'Graduation'),
  @('kanye-west--my-beautiful-dark-twisted-fantasy', 'Kanye West My Beautiful Dark Twisted Fantasy', 'My Beautiful Dark Twisted Fantasy'),
  @('kanye-west-kid-cudi--kids-see-ghosts', 'Kids See Ghosts', 'Kids See Ghosts'),
  @('post-malone--stoney', 'Post Malone Stoney', 'Stoney'),
  @('post-malone--beerbongs-bentleys', 'Post Malone beerbongs bentleys', 'beerbongs'),
  @('twenty-one-pilots--blurryface', 'Twenty One Pilots Blurryface', 'Blurryface'),
  @('post-malone--hollywood-s-bleeding', 'Post Malone Hollywood''s Bleeding', 'Hollywood''s Bleeding'),
  @('taylor-swift--1989', 'Taylor Swift 1989', '1989'),
  @('taylor-swift--fearless', 'Taylor Swift Fearless', 'Fearless'),
  @('dua-lipa--future-nostalgia', 'Dua Lipa Future Nostalgia', 'Future Nostalgia'),
  @('pink-floyd--the-dark-side-of-the-moon', 'Pink Floyd The Dark Side of the Moon', 'The Dark Side of the Moon'),
  @('pink-floyd--wish-you-were-here', 'Pink Floyd Wish You Were Here', 'Wish You Were Here'),
  @('pink-floyd--the-wall', 'Pink Floyd The Wall', 'The Wall'),
  @('supertramp--even-in-the-quietest-moments', 'Supertramp Even in the Quietest Moments', 'Even in the Quietest'),
  @('supertramp--famous-last-words', 'Supertramp Famous Last Words', 'Famous Last Words'),
  @('travis-scott--astroworld', 'Travis Scott Astroworld', 'Astroworld'),
  @('red-hot-chili-peppers--the-getaway', 'Red Hot Chili Peppers The Getaway', 'The Getaway'),
  @('twenty-one-pilots--trench', 'Twenty One Pilots Trench', 'Trench'),
  @('kanye-west--the-college-dropout', 'Kanye West The College Dropout', 'The College Dropout'),
  @('kanye-west--late-registration', 'Kanye West Late Registration', 'Late Registration'),
  @('mac-miller--k-i-d-s', 'Mac Miller K.I.D.S.', 'K.I.D.S'),
  @('j-cole--2014-forest-hills-drive', 'J. Cole 2014 Forest Hills Drive', '2014 Forest Hills Drive'),
  @('nekfeu--feu', 'Nekfeu Feu', 'Feu'),
  @('nekfeu--cyborg', 'Nekfeu Cyborg', 'Cyborg'),
  @('nekfeu--les-etoiles-vagabondes', 'Nekfeu Les etoiles vagabondes', 'Les'),
  @('ninho--destin', 'Ninho Destin', 'Destin'),
  @('damso--ipseite', 'Damso Ipseite', 'Ips'),
  @('kanye-west--ye', 'Kanye West Ye', 'Ye'),
  @('jay-z-kanye-west--watch-the-throne', 'Jay-Z Kanye West Watch the Throne', 'Watch the Throne'),
  @('jay-z--reasonable-doubt', 'Jay-Z Reasonable Doubt', 'Reasonable Doubt'),
  @('jay-z--vol-2-hard-knock-life', 'Jay-Z Hard Knock Life', 'Vol. 2'),
  @('jay-z--the-blueprint', 'Jay-Z The Blueprint', 'The Blueprint'),
  @('mac-miller--blue-slide-park', 'Mac Miller Blue Slide Park', 'Blue Slide Park'),
  @('jay-z--the-black-album', 'Jay-Z The Black Album', 'The Black Album'),
  @('jay-z--the-blueprint-3', 'Jay-Z The Blueprint 3', 'The Blueprint 3'),
  @('daft-punk--discovery', 'Daft Punk Discovery', 'Discovery'),
  @('daft-punk--random-access-memories', 'Daft Punk Random Access Memories', 'Random Access Memories'),
  @('dua-lipa--dua-lipa', 'Dua Lipa', 'Dua Lipa'),
  @('rufus-du-sol--bloom', 'RUFUS DU SOL Bloom', 'Bloom'),
  @('rufus-du-sol--solace', 'RUFUS DU SOL Solace', 'Solace'),
  @('rufus-du-sol--live-from-joshua-tree', 'RUFUS DU SOL Live from Joshua Tree', 'Live from Joshua Tree'),
  @('lost-frequencies--less-is-more', 'Lost Frequencies Less Is More', 'Less Is More'),
  @('swedish-house-mafia--paradise-again-live', 'Swedish House Mafia Paradise Again', 'Paradise Again')
)

function Simplify($s) {
  $n = $s.Normalize([Text.NormalizationForm]::FormD)
  $n = -join ($n.ToCharArray() | Where-Object { [Globalization.CharUnicodeInfo]::GetUnicodeCategory($_) -ne 'NonSpacingMark' })
  return $n.ToLowerInvariant()
}

$report = @()
foreach ($a in $albums) {
  $file, $term, $match = $a
  $path = Join-Path $out "$file.jpg"
  if (Test-Path $path) { Write-Host "skip  $file (already there)"; continue }

  $pick = $null
  foreach ($country in 'ca', 'us', 'fr') {
    $url = 'https://itunes.apple.com/search?entity=album&limit=15&country=' + $country + '&term=' + [Uri]::EscapeDataString($term)
    try { $res = (Invoke-RestMethod -Uri $url -TimeoutSec 20).results } catch { $res = @() }
    if (-not $res) { continue }
    $pick = $res | Where-Object { (Simplify $_.collectionName).StartsWith((Simplify $match)) } | Select-Object -First 1
    if (-not $pick) { $pick = $res | Select-Object -First 1 }
    if ($pick) { break }
  }

  if (-not $pick) {
    Write-Host "MISS  $file (nothing found)" -ForegroundColor Yellow
    $report += "MISSING  $file   (searched: $term)"
    continue
  }

  $img = $pick.artworkUrl100 -replace '100x100bb', '600x600bb'
  Invoke-WebRequest -Uri $img -OutFile $path -UseBasicParsing
  Write-Host "ok    $file  <-  $($pick.collectionName) / $($pick.artistName)" -ForegroundColor Green
  $report += "ok       $file   <-  $($pick.collectionName) / $($pick.artistName)"
  Start-Sleep -Milliseconds 400   # be gentle with Apple's server
}

$report | Set-Content -Encoding UTF8 (Join-Path $root 'covers-report.txt')
Write-Host ''
Write-Host 'Done. Check covers-report.txt to see which album each cover came from.'
Read-Host 'Press Enter to close'
