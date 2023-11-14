/*
 * jsDelivr bridge.
 *
 * jsDelivr serves a GitHub repo only while one commit holds at most 50 MB, and
 * only files under 20 MB. jsd_mirror.py therefore spreads a game over several
 * orphan commits ("shards") and splits big files into numbered pieces. This
 * script runs first on every page of the game and maps each request for a
 * file of the original folder layout to the shard that really holds it:
 * fetch, XMLHttpRequest, media/script/image src, workers and page navigation.
 *
 * The page is loaded with <base href> pointing at the home shard, so every
 * relative URL of the game resolves to <prefix>@<home>/<path>. A path that
 * the manifest lists elsewhere is sent there; a split file is downloaded
 * piece by piece and handed over as one stream.
 */
(function () {
  'use strict';
  if (window.__jsdBridge) return;

  var M = {"refs":[null,"9a3a169629fa490a1db7429463182032370d72de","193c466ef3ba18f2ca04594e7e8f2edbb96ab6b6","e0c175ae9031534728543b9753d871d4bac1d39c","203af2ad06b9008dacc55f7f297eee2e2cdaaf5c"],"files":{"README.md":0,"ReadMeFirst.txt":1,"controls.txt":0,"extras/- END ROLL Readme.txt":1,"extras/- Game Hints.txt":1,"extras/- On Bonus Content.txt":1,"games/ENDROLL/Backdrop/BigTank.bmp":1,"games/ENDROLL/Backdrop/Birthday.bmp":1,"games/ENDROLL/Backdrop/Birthday.png":1,"games/ENDROLL/Backdrop/Bloodclot.bmp":1,"games/ENDROLL/Backdrop/BookPlace.png":1,"games/ENDROLL/Backdrop/Bridge.bmp":1,"games/ENDROLL/Backdrop/Cloakpoint.png":1,"games/ENDROLL/Backdrop/Cradle.png":1,"games/ENDROLL/Backdrop/Darcover.png":1,"games/ENDROLL/Backdrop/DeadTreeHill.bmp":1,"games/ENDROLL/Backdrop/DozingForest.png":1,"games/ENDROLL/Backdrop/Field.png":1,"games/ENDROLL/Backdrop/Funerale.png":1,"games/ENDROLL/Backdrop/Funerale2.png":1,"games/ENDROLL/Backdrop/Hospital.bmp":1,"games/ENDROLL/Backdrop/OldGuy.png":1,"games/ENDROLL/Backdrop/Ruins.png":1,"games/ENDROLL/Backdrop/ScrollDragon.bmp":1,"games/ENDROLL/Backdrop/SecretRoute.bmp":1,"games/ENDROLL/Backdrop/Space.png":1,"games/ENDROLL/Backdrop/Tower.png":1,"games/ENDROLL/Backdrop/Tower2.png":1,"games/ENDROLL/Backdrop/Tower3.bmp":1,"games/ENDROLL/Backdrop/Warehouse.bmp":1,"games/ENDROLL/Backdrop/[Warp]DragonsPeak.png":1,"games/ENDROLL/Battle/Chill.png":1,"games/ENDROLL/Battle/Cody.png":1,"games/ENDROLL/Battle/Cody2.png":1,"games/ENDROLL/Battle/Cure.png":1,"games/ENDROLL/Battle/Darkness.png":1,"games/ENDROLL/Battle/Dogma.png":1,"games/ENDROLL/Battle/Flame1.png":1,"games/ENDROLL/Battle/Gardenia.png":1,"games/ENDROLL/Battle/Holy.png":1,"games/ENDROLL/Battle/Kantera.png":1,"games/ENDROLL/Battle/Kantera2.png":1,"games/ENDROLL/Battle/KanteraBook.png":1,"games/ENDROLL/Battle/Mireille.png":1,"games/ENDROLL/Battle/Mireille2.png":1,"games/ENDROLL/Battle/Other.png":1,"games/ENDROLL/Battle/Raymond.png":1,"games/ENDROLL/Battle/Rosary.png":1,"games/ENDROLL/Battle/Russell.png":1,"games/ENDROLL/Battle/Russell2.png":1,"games/ENDROLL/Battle/SecondWeapon.png":1,"games/ENDROLL/Battle/Strike.png":1,"games/ENDROLL/Battle/Tabasa.png":1,"games/ENDROLL/Battle/Tabasa2.png":1,"games/ENDROLL/Battle/Test.png":1,"games/ENDROLL/Battle/Test2.png":1,"games/ENDROLL/Battle/Test4.png":1,"games/ENDROLL/Battle/Walter.png":1,"games/ENDROLL/Battle/Walter2.png":1,"games/ENDROLL/Battle/Yumi.png":1,"games/ENDROLL/CharSet/BigStuff.png":1,"games/ENDROLL/CharSet/BigStuff2.png":1,"games/ENDROLL/CharSet/BigStuff3.png":1,"games/ENDROLL/CharSet/BigStuff4.png":1,"games/ENDROLL/CharSet/BigStuff5.png":1,"games/ENDROLL/CharSet/BigStuff6.png":1,"games/ENDROLL/CharSet/BigStuff7.png":1,"games/ENDROLL/CharSet/BigStuff8.png":1,"games/ENDROLL/CharSet/BigStuff9.png":1,"games/ENDROLL/CharSet/MiniMiniSmallStuff.png":1,"games/ENDROLL/CharSet/SmallStuff.png":1,"games/ENDROLL/CharSet/SmallStuff10.png":1,"games/ENDROLL/CharSet/SmallStuff11.png":1,"games/ENDROLL/CharSet/SmallStuff12.png":1,"games/ENDROLL/CharSet/SmallStuff13.png":1,"games/ENDROLL/CharSet/SmallStuff14.png":1,"games/ENDROLL/CharSet/SmallStuff15.png":1,"games/ENDROLL/CharSet/SmallStuff16.png":1,"games/ENDROLL/CharSet/SmallStuff2.png":1,"games/ENDROLL/CharSet/SmallStuff3.png":1,"games/ENDROLL/CharSet/SmallStuff4.png":1,"games/ENDROLL/CharSet/SmallStuff5.png":1,"games/ENDROLL/CharSet/SmallStuff6.png":1,"games/ENDROLL/CharSet/SmallStuff7.png":1,"games/ENDROLL/CharSet/SmallStuff8.png":1,"games/ENDROLL/CharSet/SmallStuff9.png":1,"games/ENDROLL/CharSet/Theater.png":1,"games/ENDROLL/CharSet/Theater2.png":1,"games/ENDROLL/CharSet/Vehicle.png":1,"games/ENDROLL/CharSet/WalkGraphics.png":1,"games/ENDROLL/CharSet/WalkGraphics10.png":1,"games/ENDROLL/CharSet/WalkGraphics2.png":1,"games/ENDROLL/CharSet/WalkGraphics3.png":1,"games/ENDROLL/CharSet/WalkGraphics4.png":1,"games/ENDROLL/CharSet/WalkGraphics5.png":1,"games/ENDROLL/CharSet/WalkGraphics6.png":1,"games/ENDROLL/CharSet/WalkGraphics7.png":1,"games/ENDROLL/CharSet/WalkGraphics8.png":1,"games/ENDROLL/CharSet/WalkGraphics9.png":1,"games/ENDROLL/ChipSet/BloodDungeon.png":1,"games/ENDROLL/ChipSet/Exterior.png":1,"games/ENDROLL/ChipSet/Replace.png":1,"games/ENDROLL/ChipSet/Resort.png":1,"games/ENDROLL/ChipSet/Ruins.png":1,"games/ENDROLL/ChipSet/maruta.png":1,"games/ENDROLL/EXFONT.bmp":1,"games/ENDROLL/FaceSet/Expressions.png":1,"games/ENDROLL/FaceSet/Expressions2.png":1,"games/ENDROLL/FaceSet/Expressions3.png":1,"games/ENDROLL/FaceSet/Expressions4.png":1,"games/ENDROLL/FaceSet/Expressions5.png":1,"games/ENDROLL/FaceSet/Expressions6.png":1,"games/ENDROLL/FaceSet/Expressions7.png":1,"games/ENDROLL/FaceSet/Expressions8.png":1,"games/ENDROLL/FaceSet/Expressions9.png":1,"games/ENDROLL/FaceSet/FaceGraphics.png":1,"games/ENDROLL/FaceSet/FaceGraphics2.png":1,"games/ENDROLL/FaceSet/FaceGraphics3.png":1,"games/ENDROLL/FaceSet/FaceGraphics4.png":1,"games/ENDROLL/FaceSet/Sub.png":1,"games/ENDROLL/GameOver/GameOver.png":1,"games/ENDROLL/Map0001.lmu":1,"games/ENDROLL/Map0002.lmu":1,"games/ENDROLL/Map0003.lmu":1,"games/ENDROLL/Map0004.lmu":1,"games/ENDROLL/Map0005.lmu":1,"games/ENDROLL/Map0006.lmu":1,"games/ENDROLL/Map0007.lmu":1,"games/ENDROLL/Map0008.lmu":1,"games/ENDROLL/Map0009.lmu":1,"games/ENDROLL/Map0010.lmu":1,"games/ENDROLL/Map0011.lmu":1,"games/ENDROLL/Map0012.lmu":1,"games/ENDROLL/Map0013.lmu":1,"games/ENDROLL/Map0014.lmu":1,"games/ENDROLL/Map0015.lmu":1,"games/ENDROLL/Map0016.lmu":1,"games/ENDROLL/Map0017.lmu":1,"games/ENDROLL/Map0018.lmu":1,"games/ENDROLL/Map0019.lmu":1,"games/ENDROLL/Map0020.lmu":1,"games/ENDROLL/Map0021.lmu":1,"games/ENDROLL/Map0022.lmu":1,"games/ENDROLL/Map0023.lmu":1,"games/ENDROLL/Map0024.lmu":1,"games/ENDROLL/Map0025.lmu":1,"games/ENDROLL/Map0026.lmu":1,"games/ENDROLL/Map0027.lmu":1,"games/ENDROLL/Map0028.lmu":1,"games/ENDROLL/Map0029.lmu":1,"games/ENDROLL/Map0030.lmu":1,"games/ENDROLL/Map0031.lmu":1,"games/ENDROLL/Map0032.lmu":1,"games/ENDROLL/Map0033.lmu":1,"games/ENDROLL/Map0034.lmu":1,"games/ENDROLL/Map0035.lmu":1,"games/ENDROLL/Map0036.lmu":1,"games/ENDROLL/Map0037.lmu":1,"games/ENDROLL/Map0038.lmu":1,"games/ENDROLL/Map0039.lmu":1,"games/ENDROLL/Map0040.lmu":1,"games/ENDROLL/Map0041.lmu":1,"games/ENDROLL/Map0042.lmu":1,"games/ENDROLL/Map0043.lmu":1,"games/ENDROLL/Map0044.lmu":1,"games/ENDROLL/Map0045.lmu":1,"games/ENDROLL/Map0046.lmu":1,"games/ENDROLL/Map0047.lmu":1,"games/ENDROLL/Map0048.lmu":1,"games/ENDROLL/Map0049.lmu":1,"games/ENDROLL/Map0050.lmu":1,"games/ENDROLL/Map0051.lmu":1,"games/ENDROLL/Map0052.lmu":1,"games/ENDROLL/Map0053.lmu":1,"games/ENDROLL/Map0054.lmu":1,"games/ENDROLL/Map0055.lmu":1,"games/ENDROLL/Map0056.lmu":1,"games/ENDROLL/Map0057.lmu":1,"games/ENDROLL/Map0058.lmu":1,"games/ENDROLL/Map0059.lmu":1,"games/ENDROLL/Map0060.lmu":1,"games/ENDROLL/Map0061.lmu":1,"games/ENDROLL/Map0062.lmu":1,"games/ENDROLL/Map0067.lmu":1,"games/ENDROLL/Map0068.lmu":1,"games/ENDROLL/Map0069.lmu":1,"games/ENDROLL/Map0070.lmu":1,"games/ENDROLL/Map0071.lmu":1,"games/ENDROLL/Map0072.lmu":1,"games/ENDROLL/Map0073.lmu":1,"games/ENDROLL/Map0074.lmu":1,"games/ENDROLL/Map0075.lmu":1,"games/ENDROLL/Map0076.lmu":1,"games/ENDROLL/Map0077.lmu":1,"games/ENDROLL/Map0078.lmu":1,"games/ENDROLL/Map0079.lmu":1,"games/ENDROLL/Map0080.lmu":1,"games/ENDROLL/Map0081.lmu":1,"games/ENDROLL/Map0082.lmu":1,"games/ENDROLL/Map0083.lmu":1,"games/ENDROLL/Map0084.lmu":1,"games/ENDROLL/Map0085.lmu":1,"games/ENDROLL/Map0086.lmu":1,"games/ENDROLL/Map0087.lmu":1,"games/ENDROLL/Map0088.lmu":1,"games/ENDROLL/Map0089.lmu":1,"games/ENDROLL/Map0090.lmu":1,"games/ENDROLL/Map0091.lmu":1,"games/ENDROLL/Map0092.lmu":1,"games/ENDROLL/Map0093.lmu":1,"games/ENDROLL/Map0094.lmu":1,"games/ENDROLL/Map0095.lmu":1,"games/ENDROLL/Map0096.lmu":1,"games/ENDROLL/Map0097.lmu":1,"games/ENDROLL/Map0098.lmu":1,"games/ENDROLL/Map0099.lmu":1,"games/ENDROLL/Map0100.lmu":1,"games/ENDROLL/Map0101.lmu":1,"games/ENDROLL/Map0102.lmu":1,"games/ENDROLL/Map0103.lmu":1,"games/ENDROLL/Map0104.lmu":1,"games/ENDROLL/Map0105.lmu":1,"games/ENDROLL/Map0106.lmu":1,"games/ENDROLL/Map0107.lmu":1,"games/ENDROLL/Map0108.lmu":1,"games/ENDROLL/Map0109.lmu":1,"games/ENDROLL/Map0110.lmu":1,"games/ENDROLL/Map0111.lmu":1,"games/ENDROLL/Map0112.lmu":1,"games/ENDROLL/Map0113.lmu":1,"games/ENDROLL/Map0114.lmu":1,"games/ENDROLL/Map0115.lmu":1,"games/ENDROLL/Map0116.lmu":1,"games/ENDROLL/Map0117.lmu":1,"games/ENDROLL/Map0118.lmu":1,"games/ENDROLL/Map0119.lmu":1,"games/ENDROLL/Map0120.lmu":1,"games/ENDROLL/Map0121.lmu":1,"games/ENDROLL/Map0122.lmu":1,"games/ENDROLL/Map0123.lmu":1,"games/ENDROLL/Map0124.lmu":1,"games/ENDROLL/Map0125.lmu":1,"games/ENDROLL/Map0126.lmu":1,"games/ENDROLL/Map0127.lmu":1,"games/ENDROLL/Map0128.lmu":1,"games/ENDROLL/Map0129.lmu":1,"games/ENDROLL/Map0130.lmu":1,"games/ENDROLL/Map0131.lmu":1,"games/ENDROLL/Map0132.lmu":1,"games/ENDROLL/Map0133.lmu":1,"games/ENDROLL/Map0134.lmu":1,"games/ENDROLL/Map0135.lmu":1,"games/ENDROLL/Map0136.lmu":1,"games/ENDROLL/Map0138.lmu":1,"games/ENDROLL/Map0139.lmu":1,"games/ENDROLL/Map0140.lmu":1,"games/ENDROLL/Map0141.lmu":1,"games/ENDROLL/Map0142.lmu":1,"games/ENDROLL/Map0143.lmu":1,"games/ENDROLL/Map0144.lmu":1,"games/ENDROLL/Map0145.lmu":1,"games/ENDROLL/Map0146.lmu":1,"games/ENDROLL/Map0147.lmu":1,"games/ENDROLL/Map0148.lmu":1,"games/ENDROLL/Map0149.lmu":1,"games/ENDROLL/Map0150.lmu":1,"games/ENDROLL/Map0151.lmu":1,"games/ENDROLL/Map0152.lmu":1,"games/ENDROLL/Map0153.lmu":1,"games/ENDROLL/Map0154.lmu":1,"games/ENDROLL/Map0155.lmu":1,"games/ENDROLL/Map0156.lmu":1,"games/ENDROLL/Map0157.lmu":1,"games/ENDROLL/Map0158.lmu":1,"games/ENDROLL/Map0159.lmu":1,"games/ENDROLL/Map0160.lmu":1,"games/ENDROLL/Map0161.lmu":1,"games/ENDROLL/Map0162.lmu":1,"games/ENDROLL/Map0163.lmu":1,"games/ENDROLL/Map0164.lmu":1,"games/ENDROLL/Map0165.lmu":1,"games/ENDROLL/Map0166.lmu":1,"games/ENDROLL/Map0167.lmu":1,"games/ENDROLL/Map0168.lmu":1,"games/ENDROLL/Map0169.lmu":1,"games/ENDROLL/Map0170.lmu":1,"games/ENDROLL/Map0171.lmu":1,"games/ENDROLL/Map0172.lmu":1,"games/ENDROLL/Map0173.lmu":1,"games/ENDROLL/Map0174.lmu":1,"games/ENDROLL/Map0175.lmu":1,"games/ENDROLL/Map0176.lmu":1,"games/ENDROLL/Map0177.lmu":1,"games/ENDROLL/Map0178.lmu":1,"games/ENDROLL/Map0179.lmu":1,"games/ENDROLL/Map0180.lmu":1,"games/ENDROLL/Map0181.lmu":1,"games/ENDROLL/Map0182.lmu":1,"games/ENDROLL/Map0183.lmu":1,"games/ENDROLL/Map0184.lmu":1,"games/ENDROLL/Map0185.lmu":1,"games/ENDROLL/Map0186.lmu":1,"games/ENDROLL/Map0187.lmu":1,"games/ENDROLL/Map0188.lmu":1,"games/ENDROLL/Map0189.lmu":1,"games/ENDROLL/Map0190.lmu":1,"games/ENDROLL/Map0191.lmu":1,"games/ENDROLL/Map0192.lmu":1,"games/ENDROLL/Map0193.lmu":1,"games/ENDROLL/Map0194.lmu":1,"games/ENDROLL/Map0195.lmu":1,"games/ENDROLL/Map0196.lmu":1,"games/ENDROLL/Map0197.lmu":1,"games/ENDROLL/Map0198.lmu":1,"games/ENDROLL/Map0199.lmu":1,"games/ENDROLL/Map0200.lmu":1,"games/ENDROLL/Map0201.lmu":1,"games/ENDROLL/Map0202.lmu":1,"games/ENDROLL/Map0203.lmu":1,"games/ENDROLL/Map0204.lmu":1,"games/ENDROLL/Map0205.lmu":1,"games/ENDROLL/Map0206.lmu":1,"games/ENDROLL/Map0207.lmu":1,"games/ENDROLL/Map0208.lmu":1,"games/ENDROLL/Map0209.lmu":1,"games/ENDROLL/Map0210.lmu":1,"games/ENDROLL/Map0211.lmu":1,"games/ENDROLL/Map0212.lmu":1,"games/ENDROLL/Map0213.lmu":1,"games/ENDROLL/Map0214.lmu":1,"games/ENDROLL/Map0215.lmu":1,"games/ENDROLL/Map0216.lmu":1,"games/ENDROLL/Map0217.lmu":1,"games/ENDROLL/Map0218.lmu":1,"games/ENDROLL/Map0219.lmu":1,"games/ENDROLL/Map0220.lmu":1,"games/ENDROLL/Monster/AgedOne.png":1,"games/ENDROLL/Monster/BeerBottle.png":1,"games/ENDROLL/Monster/BeerBottleBig.png":1,"games/ENDROLL/Monster/BirthdayCake.png":1,"games/ENDROLL/Monster/BirthdayPresent.png":1,"games/ENDROLL/Monster/BitterCurse.png":1,"games/ENDROLL/Monster/BlessedGirl.png":1,"games/ENDROLL/Monster/Bloodclot.png":1,"games/ENDROLL/Monster/Bloodclot2.png":1,"games/ENDROLL/Monster/BookBook.png":1,"games/ENDROLL/Monster/BookMonster.png":1,"games/ENDROLL/Monster/BrainRun.png":1,"games/ENDROLL/Monster/Calamity.png":1,"games/ENDROLL/Monster/Cattie.png":1,"games/ENDROLL/Monster/Darcover.png":1,"games/ENDROLL/Monster/Darcover2.png":1,"games/ENDROLL/Monster/DeadTreeGoddess.png":1,"games/ENDROLL/Monster/DeadTreeGoddess2.png":1,"games/ENDROLL/Monster/Deathbed.png":1,"games/ENDROLL/Monster/Demon.png":1,"games/ENDROLL/Monster/EyelessJizo.png":1,"games/ENDROLL/Monster/FamiliarLookingBoy.png":1,"games/ENDROLL/Monster/GoodMemory.png":1,"games/ENDROLL/Monster/GoodMemory2.png":1,"games/ENDROLL/Monster/Informant.png":1,"games/ENDROLL/Monster/JealousBeast.png":1,"games/ENDROLL/Monster/JealousyInferiority.png":1,"games/ENDROLL/Monster/Kuchinashi.png":1,"games/ENDROLL/Monster/Loiter.png":1,"games/ENDROLL/Monster/MadFlower.png":1,"games/ENDROLL/Monster/Matchbox.png":1,"games/ENDROLL/Monster/MemoryGirl.png":1,"games/ENDROLL/Monster/Microbe.png":1,"games/ENDROLL/Monster/Mom.png":1,"games/ENDROLL/Monster/Monkey.png":1,"games/ENDROLL/Monster/Monkey2.png":1,"games/ENDROLL/Monster/MrBook.png":1,"games/ENDROLL/Monster/MysteryFish.png":1,"games/ENDROLL/Monster/OldGuy.png":1,"games/ENDROLL/Monster/PetiUnknown.png":1,"games/ENDROLL/Monster/Psychedelic.png":1,"games/ENDROLL/Monster/Scream.png":1,"games/ENDROLL/Monster/Scream2.png":1,"games/ENDROLL/Monster/ShadowLantern.png":1,"games/ENDROLL/Monster/Sin.png":1,"games/ENDROLL/Monster/SinLeftHand.png":1,"games/ENDROLL/Monster/SinRightHand.png":1,"games/ENDROLL/Monster/SomethingBurning.png":1,"games/ENDROLL/Monster/Teketeke.png":1,"games/ENDROLL/Monster/TragicBirthday.png":1,"games/ENDROLL/Monster/TreeLady.png":1,"games/ENDROLL/Monster/Tripper.png":1,"games/ENDROLL/Monster/Unknown.png":1,"games/ENDROLL/Monster/UnsentLetter.png":1,"games/ENDROLL/Monster/VestigeMonster.png":1,"games/ENDROLL/Monster/WisdomBox.png":1,"games/ENDROLL/Monster/WisdomObserver.png":1,"games/ENDROLL/Monster/WisdomObserver2.png":1,"games/ENDROLL/Monster/WitnessingOne.png":1,"games/ENDROLL/Monster/ZooTicket.png":1,"games/ENDROLL/Music/'Russell ~end roll~'.mp3":1,"games/ENDROLL/Music/'Russell'.mp3":1,"games/ENDROLL/Music/AirConditioning.mp3":1,"games/ENDROLL/Music/Beat.mp3":1,"games/ENDROLL/Music/Boat1.mid":1,"games/ENDROLL/Music/Boat2.mid":1,"games/ENDROLL/Music/Calm.mp3":1,"games/ENDROLL/Music/CarefreeTown.mp3":1,"games/ENDROLL/Music/Confront.mp3":1,"games/ENDROLL/Music/Cradle.mp3":1,"games/ENDROLL/Music/DarcoverTown.mp3":1,"games/ENDROLL/Music/DeepSea.mp3":1,"games/ENDROLL/Music/Delusion.mp3":1,"games/ENDROLL/Music/DenseJungle.mp3":1,"games/ENDROLL/Music/Depths.mp3":1,"games/ENDROLL/Music/Dondoko.mp3":1,"games/ENDROLL/Music/DragonsPeak.mp3":1,"games/ENDROLL/Music/DreamDweller.mp3":1,"games/ENDROLL/Music/EerieAndStrange.mp3":1,"games/ENDROLL/Music/Famico.mp3":1,"games/ENDROLL/Music/Festival.mp3":1,"games/ENDROLL/Music/Footsteps.mp3":1,"games/ENDROLL/Music/HappyBirthday.mp3":1,"games/ENDROLL/Music/Heavy.mp3":1,"games/ENDROLL/Music/Horraa.mp3":1,"games/ENDROLL/Music/ImpregnableForest.mp3":1,"games/ENDROLL/Music/JInn2.mid":1,"games/ENDROLL/Music/KanteraClinic.mp3":1,"games/ENDROLL/Music/Muddy.mp3":1,"games/ENDROLL/Music/NightPlace.mp3":1,"games/ENDROLL/Music/Nmooohn.mp3":1,"games/ENDROLL/Music/NoonForest.mp3":1,"games/ENDROLL/Music/Pokopoko.mp3":1,"games/ENDROLL/Music/SEClock.mp3":1,"games/ENDROLL/Music/SEQuake.mp3":1,"games/ENDROLL/Music/SERain.mp3":1,"games/ENDROLL/Music/SESea.mp3":1,"games/ENDROLL/Music/ScaryPlace.mp3":2,"games/ENDROLL/Music/Seaside.mp3":1,"games/ENDROLL/Music/Sky.mp3":2,"games/ENDROLL/Music/Snow.mp3":2,"games/ENDROLL/Music/StrangeTown.mp3":2,"games/ENDROLL/Music/Success.mp3":2,"games/ENDROLL/Music/Suspicious.mp3":2,"games/ENDROLL/Music/ThemeBattle.mp3":2,"games/ENDROLL/Music/Title.mp3":2,"games/ENDROLL/Music/Tranquil.mp3":2,"games/ENDROLL/Music/UndesiredTruth.mp3":2,"games/ENDROLL/Music/Vehicle1.mid":1,"games/ENDROLL/Music/ViolentEmotion.mp3":2,"games/ENDROLL/Music/Warehouse.mp3":2,"games/ENDROLL/Music/WhatDoYouSee.mp3":2,"games/ENDROLL/Music/YourRequest.mp3":2,"games/ENDROLL/Music/audio_3031.mp3":2,"games/ENDROLL/Music/end roll.mp3":2,"games/ENDROLL/Panorama/'Russell'.png":1,"games/ENDROLL/Panorama/AmaryllisField.png":1,"games/ENDROLL/Panorama/BAD.png":1,"games/ENDROLL/Panorama/BDBreakRoom.png":1,"games/ENDROLL/Panorama/BDSmallRoom.png":1,"games/ENDROLL/Panorama/Church.png":1,"games/ENDROLL/Panorama/CliffHouse.png":2,"games/ENDROLL/Panorama/Cloakpoint.png":2,"games/ENDROLL/Panorama/CloakpointRoom.png":1,"games/ENDROLL/Panorama/CloakpointTheater.png":2,"games/ENDROLL/Panorama/DarcoverDungeon.png":2,"games/ENDROLL/Panorama/DarcoverInside.png":2,"games/ENDROLL/Panorama/DarcoverInside2.png":2,"games/ENDROLL/Panorama/DarcoverTown.png":2,"games/ENDROLL/Panorama/Dark.png":2,"games/ENDROLL/Panorama/DeadTreeHill.png":2,"games/ENDROLL/Panorama/DeadTreeHillDecaptiated.png":2,"games/ENDROLL/Panorama/DeepSeaAquarium.png":2,"games/ENDROLL/Panorama/DeepSeaAquarium2.png":2,"games/ENDROLL/Panorama/DeepSeaAquariumLeft.png":2,"games/ENDROLL/Panorama/DeepSeaAquariumUp.png":2,"games/ENDROLL/Panorama/DeepSeaBigTank.png":2,"games/ENDROLL/Panorama/DeepSeaMiddleRoom.png":2,"games/ENDROLL/Panorama/DeepSeaSmallRoom.png":2,"games/ENDROLL/Panorama/DeepSeaSmallRoom2.png":2,"games/ENDROLL/Panorama/DozingCaveEntrance.png":2,"games/ENDROLL/Panorama/DozingForestSouth.png":2,"games/ENDROLL/Panorama/DragonsPeak.png":2,"games/ENDROLL/Panorama/DragonsPeakInside.png":2,"games/ENDROLL/Panorama/DragonsPeakInsideBig.png":2,"games/ENDROLL/Panorama/DragonsPeakMedicine.png":2,"games/ENDROLL/Panorama/DragonsPeakWarehouse.png":2,"games/ENDROLL/Panorama/EndRoll.png":2,"games/ENDROLL/Panorama/FuneralAshes.png":2,"games/ENDROLL/Panorama/FuneralAshes2.png":2,"games/ENDROLL/Panorama/FuneralCrematorium.png":2,"games/ENDROLL/Panorama/Funerale.png":2,"games/ENDROLL/Panorama/FuneraleGate.png":2,"games/ENDROLL/Panorama/Gallery.png":2,"games/ENDROLL/Panorama/Gardenia.png":2,"games/ENDROLL/Panorama/Girly.png":2,"games/ENDROLL/Panorama/Hospital.png":2,"games/ENDROLL/Panorama/Hospital2F.png":2,"games/ENDROLL/Panorama/Hospital2FRight.png":2,"games/ENDROLL/Panorama/HospitalEntrance.png":2,"games/ENDROLL/Panorama/HospitalRightPassage.png":2,"games/ENDROLL/Panorama/HospitalRoom.png":2,"games/ENDROLL/Panorama/InforMashun.png":2,"games/ENDROLL/Panorama/Jail.png":2,"games/ENDROLL/Panorama/KindOldGuys.png":2,"games/ENDROLL/Panorama/KindRoomInside.png":2,"games/ENDROLL/Panorama/MayorsHouse.png":2,"games/ENDROLL/Panorama/MayorsHouse2.png":2,"games/ENDROLL/Panorama/MedicineShopInside.png":2,"games/ENDROLL/Panorama/MountainCradleCliff.png":2,"games/ENDROLL/Panorama/MountainHutInside.png":2,"games/ENDROLL/Panorama/MountainTrail(Cliff).png":2,"games/ENDROLL/Panorama/MountainTrail.png":2,"games/ENDROLL/Panorama/MountainTrail2.png":2,"games/ENDROLL/Panorama/Musicc.png":2,"games/ENDROLL/Panorama/Musicc2.png":2,"games/ENDROLL/Panorama/MyHouse.png":2,"games/ENDROLL/Panorama/NightSky2.png":2,"games/ENDROLL/Panorama/PuddleApartments.png":2,"games/ENDROLL/Panorama/PuddleApartmentsRoom.png":2,"games/ENDROLL/Panorama/PurpleDoor.png":2,"games/ENDROLL/Panorama/Recipe.png":2,"games/ENDROLL/Panorama/Red.png":2,"games/ENDROLL/Panorama/Rooftop.png":2,"games/ENDROLL/Panorama/RooftopSmallRoom - Copy.png":2,"games/ENDROLL/Panorama/RooftopSmallRoom.png":2,"games/ENDROLL/Panorama/Russell2.png":2,"games/ENDROLL/Panorama/Russell3.png":2,"games/ENDROLL/Panorama/Russell4.png":2,"games/ENDROLL/Panorama/SOS.png":2,"games/ENDROLL/Panorama/SSHBlood.png":2,"games/ENDROLL/Panorama/SSHLeft2F.png":2,"games/ENDROLL/Panorama/SSHLeftMiddle.png":2,"games/ENDROLL/Panorama/SSHPink2F.png":2,"games/ENDROLL/Panorama/SSHPinkRoom.png":2,"games/ENDROLL/Panorama/SSHRightMiddle.png":2,"games/ENDROLL/Panorama/SSHRoom.png":2,"games/ENDROLL/Panorama/SeasideHannariHotel.png":2,"games/ENDROLL/Panorama/SeasidePath(Festival).png":2,"games/ENDROLL/Panorama/SeasidePath(Hospital).png":2,"games/ENDROLL/Panorama/SeasidePath(Left).png":2,"games/ENDROLL/Panorama/SecretRoute2.png":2,"games/ENDROLL/Panorama/SecretRouteEntrance.png":2,"games/ENDROLL/Panorama/SecretSmallRoom.png":2,"games/ENDROLL/Panorama/SecretSmallRoom2.png":2,"games/ENDROLL/Panorama/SecretToVillage.png":2,"games/ENDROLL/Panorama/Sky2.png":2,"games/ENDROLL/Panorama/SnowInsideRoom.png":2,"games/ENDROLL/Panorama/Space.png":2,"games/ENDROLL/Panorama/SubconsciousHospital.png":2,"games/ENDROLL/Panorama/SuspiciousHouse.png":2,"games/ENDROLL/Panorama/Toilet.png":2,"games/ENDROLL/Panorama/Town.png":2,"games/ENDROLL/Panorama/Town2.png":2,"games/ENDROLL/Panorama/Town2Replace.png":2,"games/ENDROLL/Panorama/Town3.png":2,"games/ENDROLL/Panorama/TragicBirthday.png":2,"games/ENDROLL/Panorama/UnadjustedBackground.png":2,"games/ENDROLL/Panorama/WarehouseMap.png":2,"games/ENDROLL/Panorama/WarehouseMap2.png":2,"games/ENDROLL/Panorama/Well.png":2,"games/ENDROLL/Panorama/[HDStore]InsideStore.png":2,"games/ENDROLL/Panorama/[Mad]MyHouse.png":2,"games/ENDROLL/Panorama/[True]Church.png":2,"games/ENDROLL/Panorama/[True]Gardenia.png":2,"games/ENDROLL/Panorama/[True]Jail.png":2,"games/ENDROLL/Panorama/[True]Kantera.png":2,"games/ENDROLL/Panorama/[Warp]BD.png":2,"games/ENDROLL/Panorama/[Warp]Birthday.png":2,"games/ENDROLL/Panorama/[Warp]Darcover.png":2,"games/ENDROLL/Panorama/[Warp]DarcoverInside.png":2,"games/ENDROLL/Panorama/[Warp]DarcoverInside2.png":2,"games/ENDROLL/Panorama/[Warp]DeadTreeHill.png":2,"games/ENDROLL/Panorama/[Warp]DragonsPeak.png":2,"games/ENDROLL/Panorama/[Warp]Seaside.png":2,"games/ENDROLL/Panorama/[goodbye]Entrance.png":2,"games/ENDROLL/Picture/Birthday.png":2,"games/ENDROLL/Picture/Birthday2.png":2,"games/ENDROLL/Picture/Birthday3.png":2,"games/ENDROLL/Picture/Birthday4.png":2,"games/ENDROLL/Picture/Cracks1.png":2,"games/ENDROLL/Picture/Cracks2.png":2,"games/ENDROLL/Picture/Cracks3.png":2,"games/ENDROLL/Picture/Cracks4.png":2,"games/ENDROLL/Picture/Cracks5.png":2,"games/ENDROLL/Picture/Darcover.png":2,"games/ENDROLL/Picture/END CowardsDream.png":2,"games/ENDROLL/Picture/END.png":2,"games/ENDROLL/Picture/Fog.png":2,"games/ENDROLL/Picture/Illumination.png":2,"games/ENDROLL/Picture/Monkey.png":2,"games/ENDROLL/Picture/Mosaic - Copy.png":2,"games/ENDROLL/Picture/Mosaic.png":2,"games/ENDROLL/Picture/Nightmare.png":2,"games/ENDROLL/Picture/Perished.png":2,"games/ENDROLL/Picture/Title.png":2,"games/ENDROLL/Picture/WitnessingOne.png":2,"games/ENDROLL/Picture/WitnessingOne2.png":2,"games/ENDROLL/Picture/WitnessingOne3.png":2,"games/ENDROLL/Picture/WitnessingOne4.png":2,"games/ENDROLL/Picture/pCody.png":2,"games/ENDROLL/Picture/pDogma.png":2,"games/ENDROLL/Picture/pFairia.png":2,"games/ENDROLL/Picture/pGardenia.png":2,"games/ENDROLL/Picture/pInformant.png":2,"games/ENDROLL/Picture/pKantera.png":2,"games/ENDROLL/Picture/pMireille.png":2,"games/ENDROLL/Picture/pRaymond.png":2,"games/ENDROLL/Picture/pRussell.png":2,"games/ENDROLL/Picture/pRussell2 - Copy.png":2,"games/ENDROLL/Picture/pRussell3 - Copy.png":2,"games/ENDROLL/Picture/pRussell3.png":2,"games/ENDROLL/Picture/pSaxon.png":2,"games/ENDROLL/Picture/pTabasa.png":2,"games/ENDROLL/Picture/pWalter.png":2,"games/ENDROLL/Picture/pYue.png":2,"games/ENDROLL/Picture/pYumi.png":2,"games/ENDROLL/RPG_RT.exe":[[2,"games/ENDROLL/RPG_RT.exe~00",746496]],"games/ENDROLL/RPG_RT.ini":1,"games/ENDROLL/RPG_RT.ldb":2,"games/ENDROLL/RPG_RT.lmt":2,"games/ENDROLL/Sound/Ascension.wav":2,"games/ENDROLL/Sound/Baby(soundseekers blog).wav":2,"games/ENDROLL/Sound/Battle1.wav":2,"games/ENDROLL/Sound/Beat.wav":2,"games/ENDROLL/Sound/Bell.wav":2,"games/ENDROLL/Sound/Bite.wav":2,"games/ENDROLL/Sound/Bizarre.wav":2,"games/ENDROLL/Sound/BlackPhone.wav":3,"games/ENDROLL/Sound/Bow2.wav":2,"games/ENDROLL/Sound/Breath.wav":2,"games/ENDROLL/Sound/Buzzer.wav":2,"games/ENDROLL/Sound/Buzzer1.wav":2,"games/ENDROLL/Sound/Cancel1.wav":2,"games/ENDROLL/Sound/Cancel2.wav":2,"games/ENDROLL/Sound/Cat.wav":2,"games/ENDROLL/Sound/Chicken.wav":2,"games/ENDROLL/Sound/ChildLaugh.wav":2,"games/ENDROLL/Sound/Chill1.wav":2,"games/ENDROLL/Sound/Chill11.wav":2,"games/ENDROLL/Sound/Chill4.wav":2,"games/ENDROLL/Sound/Chill5.wav":2,"games/ENDROLL/Sound/Chill6.wav":2,"games/ENDROLL/Sound/Chill7.wav":2,"games/ENDROLL/Sound/Chill8.wav":2,"games/ENDROLL/Sound/Clock.wav":2,"games/ENDROLL/Sound/Close1.wav":2,"games/ENDROLL/Sound/Close2.wav":2,"games/ENDROLL/Sound/Confirm1.wav":2,"games/ENDROLL/Sound/Confirm2.wav":2,"games/ENDROLL/Sound/Correct1.wav":2,"games/ENDROLL/Sound/Correct2.wav":2,"games/ENDROLL/Sound/Cursor1.wav":2,"games/ENDROLL/Sound/Cursor2.wav":2,"games/ENDROLL/Sound/Cut1.wav":2,"games/ENDROLL/Sound/Cut10.wav":2,"games/ENDROLL/Sound/Cut11.wav":2,"games/ENDROLL/Sound/Cut6.wav":2,"games/ENDROLL/Sound/Cut7.wav":2,"games/ENDROLL/Sound/Cut8.wav":2,"games/ENDROLL/Sound/Damage2.wav":2,"games/ENDROLL/Sound/Dark3.wav":2,"games/ENDROLL/Sound/Dark4.wav":2,"games/ENDROLL/Sound/Dark5.wav":2,"games/ENDROLL/Sound/Darkness.wav":2,"games/ENDROLL/Sound/Defeat1.wav":2,"games/ENDROLL/Sound/Defeat2.wav":2,"games/ENDROLL/Sound/Dog.wav":2,"games/ENDROLL/Sound/Down.wav":2,"games/ENDROLL/Sound/Earth1.wav":2,"games/ENDROLL/Sound/Earth10.wav":2,"games/ENDROLL/Sound/Earth2.wav":2,"games/ENDROLL/Sound/Earth4.wav":2,"games/ENDROLL/Sound/Evade1.wav":2,"games/ENDROLL/Sound/Explode1.wav":2,"games/ENDROLL/Sound/Explode3.wav":2,"games/ENDROLL/Sound/Explode4.wav":2,"games/ENDROLL/Sound/Explode7.wav":2,"games/ENDROLL/Sound/Fall1.wav":2,"games/ENDROLL/Sound/Fall2.wav":2,"games/ENDROLL/Sound/Flame1.wav":2,"games/ENDROLL/Sound/Flame2.wav":2,"games/ENDROLL/Sound/Flame4.wav":2,"games/ENDROLL/Sound/Flame5.wav":2,"games/ENDROLL/Sound/Flame6.wav":2,"games/ENDROLL/Sound/Flash1.wav":2,"games/ENDROLL/Sound/Flash3.wav":2,"games/ENDROLL/Sound/Flee.wav":2,"games/ENDROLL/Sound/Footsteps.wav":2,"games/ENDROLL/Sound/Gasasa.wav":2,"games/ENDROLL/Sound/Gii.wav":2,"games/ENDROLL/Sound/Glare.wav":2,"games/ENDROLL/Sound/HappyBirthday.wav":2,"games/ENDROLL/Sound/Holy1.wav":2,"games/ENDROLL/Sound/Holy2.wav":2,"games/ENDROLL/Sound/Holy3.wav":2,"games/ENDROLL/Sound/Holy5.wav":2,"games/ENDROLL/Sound/Holy6.wav":2,"games/ENDROLL/Sound/Holy7.wav":2,"games/ENDROLL/Sound/Holy8.wav":2,"games/ENDROLL/Sound/Holy9.wav":2,"games/ENDROLL/Sound/Horse.wav":2,"games/ENDROLL/Sound/Item1.wav":2,"games/ENDROLL/Sound/Jump1.wav":2,"games/ENDROLL/Sound/Jump2.wav":2,"games/ENDROLL/Sound/Key.wav":2,"games/ENDROLL/Sound/Knock.wav":2,"games/ENDROLL/Sound/Koppon.wav":2,"games/ENDROLL/Sound/Kyaa.wav":2,"games/ENDROLL/Sound/Laughter.wav":2,"games/ENDROLL/Sound/Mastering.wav":2,"games/ENDROLL/Sound/Monster1.wav":2,"games/ENDROLL/Sound/Movement.wav":2,"games/ENDROLL/Sound/Nmooohn.wav":2,"games/ENDROLL/Sound/Numb1.wav":2,"games/ENDROLL/Sound/Numb2.wav":2,"games/ENDROLL/Sound/Numb3.wav":2,"games/ENDROLL/Sound/Open1.wav":2,"games/ENDROLL/Sound/Open2.wav":2,"games/ENDROLL/Sound/PageTurn.wav":2,"games/ENDROLL/Sound/Pencil.wav":2,"games/ENDROLL/Sound/Phone.wav":3,"games/ENDROLL/Sound/Pipigah.wav":3,"games/ENDROLL/Sound/PlaceObject.wav":3,"games/ENDROLL/Sound/Poison.wav":2,"games/ENDROLL/Sound/Ponyo.wav":3,"games/ENDROLL/Sound/Quake1.wav":3,"games/ENDROLL/Sound/Quake2.wav":3,"games/ENDROLL/Sound/Recover4.wav":3,"games/ENDROLL/Sound/Recover5.wav":3,"games/ENDROLL/Sound/Recover6.wav":3,"games/ENDROLL/Sound/Recover7.wav":3,"games/ENDROLL/Sound/SandCloud.wav":3,"games/ENDROLL/Sound/Sea1.wav":3,"games/ENDROLL/Sound/Sea2.wav":3,"games/ENDROLL/Sound/SelectLong.wav":3,"games/ENDROLL/Sound/Shan.wav":3,"games/ENDROLL/Sound/Shatter.wav":3,"games/ENDROLL/Sound/Sleep.wav":3,"games/ENDROLL/Sound/Song.wav":3,"games/ENDROLL/Sound/SoundWave1.wav":3,"games/ENDROLL/Sound/Strike1.wav":2,"games/ENDROLL/Sound/Strike2.wav":2,"games/ENDROLL/Sound/Strike3.wav":3,"games/ENDROLL/Sound/Strike4.wav":3,"games/ENDROLL/Sound/Strike5.wav":3,"games/ENDROLL/Sound/Strike6.wav":3,"games/ENDROLL/Sound/Strike7.wav":3,"games/ENDROLL/Sound/Success.wav":3,"games/ENDROLL/Sound/Switch1.wav":3,"games/ENDROLL/Sound/Switch2.wav":3,"games/ENDROLL/Sound/Sword1.wav":3,"games/ENDROLL/Sound/Sword2.wav":3,"games/ENDROLL/Sound/Sword3.wav":3,"games/ENDROLL/Sound/Teleport2.wav":3,"games/ENDROLL/Sound/Thunder5.wav":3,"games/ENDROLL/Sound/Thunder6.wav":3,"games/ENDROLL/Sound/Thunder8.wav":3,"games/ENDROLL/Sound/Tiger.wav":3,"games/ENDROLL/Sound/Wall1.wav":3,"games/ENDROLL/Sound/Wall2.wav":3,"games/ENDROLL/Sound/Water1.wav":3,"games/ENDROLL/Sound/Wind1.wav":3,"games/ENDROLL/Sound/Wind4.wav":3,"games/ENDROLL/Sound/Wind7.wav":3,"games/ENDROLL/Sound/Woman.wav":3,"games/ENDROLL/Sound/Wrong1.wav":3,"games/ENDROLL/Sound/Wrong2.wav":3,"games/ENDROLL/System/SystemApple.png":3,"games/ENDROLL/System/SystemBlack.png":3,"games/ENDROLL/System/SystemHospital.png":3,"games/ENDROLL/Title/Title2.png":3,"games/ENDROLL/gencache":3,"games/ENDROLL/index.json":3,"index.html":0,"index.js":0,"index.wasm":4},"gunzip":[]};

  var script = document.currentScript;
  var where = /^(.*?@)([^\/?#]+)\//.exec(script && script.src || '');
  if (!where) {
    console.error('[jsd] cannot tell which commit this page was loaded from');
    return;
  }
  var PREFIX = where[1];
  var HOME = where[2];
  // The page's own address (set by the host site). Code that resolves paths
  // against location.href or document.URL instead of <base> lands here.
  var ROOT = typeof window.__jsdRoot === 'string' ? window.__jsdRoot : null;
  // The page's folder inside the game, when the host could not put it in the
  // page's address (a site opened from a file cannot change it).
  var SUB = typeof window.__jsdSub === 'string' ? window.__jsdSub : '';
  var refs = M.refs.map(function (r) { return r || HOME; });
  var files = M.files;
  var gunzip = {};
  (M.gunzip || []).forEach(function (p) { gunzip[p] = true; });
  var own = Object.prototype.hasOwnProperty;
  var noop = function () {};

  function encodePath(p) {
    return p.split('/').map(encodeURIComponent).join('/');
  }

  function cdnUrl(shard, path) {
    return PREFIX + refs[shard] + '/' + encodePath(path);
  }

  function absolute(u) {
    try { return new URL(String(u), document.baseURI).href; } catch (e) { return null; }
  }

  // Path inside the game for a URL that points into this repo, else null.
  function gamePath(u) {
    var a = absolute(u);
    var p;
    if (!a) return null;
    if (a.indexOf(PREFIX) === 0) {
      var rest = a.slice(PREFIX.length);
      var slash = rest.indexOf('/');
      if (slash < 0) return null;
      p = rest.slice(slash + 1);
    } else if (ROOT && a.indexOf(ROOT) === 0) {
      p = SUB + a.slice(ROOT.length);
    } else {
      return null;
    }
    p = p.replace(/[?#].*$/, '');
    try { p = decodeURIComponent(p); } catch (e) {}
    if (p === '' || p.charAt(p.length - 1) === '/') p += 'index.html';
    return p;
  }

  function lookup(p) {
    return p !== null && own.call(files, p) ? files[p] : undefined;
  }

  // A single file in one shard that the browser can fetch as it is.
  function directUrl(p, e) {
    return typeof e === 'number' && !gunzip[p] ? cdnUrl(e, p) : null;
  }

  var TYPES = {
    wasm: 'application/wasm', js: 'text/javascript', mjs: 'text/javascript',
    json: 'application/json', html: 'text/html', css: 'text/css', txt: 'text/plain',
    png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif',
    svg: 'image/svg+xml', ico: 'image/x-icon', mp4: 'video/mp4', webm: 'video/webm',
    ogg: 'audio/ogg', mp3: 'audio/mpeg', wav: 'audio/wav', ttf: 'font/ttf', otf: 'font/otf',
    woff: 'font/woff', woff2: 'font/woff2', zip: 'application/zip'
  };

  function typeOf(p) {
    var ext = (/\.([a-z0-9]+)$/i.exec(p) || [])[1];
    return (ext && TYPES[ext.toLowerCase()]) || 'application/octet-stream';
  }

  var nativeFetch = window.fetch.bind(window);

  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  // jsDelivr sometimes fails the first request for a file it has not cached yet.
  function fetchPiece(url, tries) {
    return nativeFetch(url, { credentials: 'omit' }).then(function (r) {
      if (!r.ok && r.status !== 404 && tries > 1) {
        return wait(1500).then(function () { return fetchPiece(url, tries - 1); });
      }
      if (!r.ok) throw new Error('[jsd] ' + url + ': HTTP ' + r.status);
      return r;
    }, function (err) {
      if (tries > 1) return wait(1500).then(function () { return fetchPiece(url, tries - 1); });
      throw err;
    });
  }

  function piecesOf(p, e) {
    return typeof e === 'number' ? [[e, p]] : e;
  }

  // One Response for a file spread over one or more pieces. The next piece
  // starts downloading while the current one is being read.
  function joined(p, e, method, onProgress) {
    var pieces = piecesOf(p, e);
    var total = 0;
    var known = true;
    pieces.forEach(function (x) { if (typeof x[2] === 'number') total += x[2]; else known = false; });
    var headers = { 'Content-Type': typeOf(gunzip[p] ? p.replace(/\.gz$/i, '') : p) };
    if (known && !gunzip[p]) headers['Content-Length'] = String(total);
    if (method === 'HEAD') {
      return Promise.resolve(new Response(null, { status: 200, headers: headers }));
    }
    function open(i) { return fetchPiece(cdnUrl(pieces[i][0], pieces[i][1]), 3); }
    var loaded = 0;
    return open(0).then(function (first) {
      var reader = first.body.getReader();
      var nextIndex = 1;
      var next = pieces.length > 1 ? open(1) : null;
      if (next) next.catch(noop);
      var body = new ReadableStream({
        pull: function (ctl) {
          return reader.read().then(function step(chunk) {
            if (!chunk.done) {
              loaded += chunk.value.byteLength;
              if (onProgress) onProgress(loaded, known ? total : 0);
              ctl.enqueue(chunk.value);
              return;
            }
            if (nextIndex >= pieces.length) { ctl.close(); return; }
            return next.then(function (r) {
              nextIndex++;
              next = nextIndex < pieces.length ? open(nextIndex) : null;
              if (next) next.catch(noop);
              reader = r.body.getReader();
              return reader.read().then(step);
            });
          });
        },
        cancel: function (why) { return reader.cancel(why).catch(noop); }
      });
      var stream = gunzip[p] ? body.pipeThrough(new DecompressionStream('gzip')) : body;
      return new Response(stream, { status: 200, statusText: 'OK', headers: headers });
    });
  }

  var blobCache = {};
  function blobUrl(p, e, onProgress) {
    if (!blobCache[p]) {
      blobCache[p] = joined(p, e, 'GET', onProgress)
        .then(function (r) { return r.blob(); })
        .then(function (b) { return URL.createObjectURL(b); });
      blobCache[p].catch(function () { delete blobCache[p]; });
    }
    return blobCache[p];
  }

  // "bytes=a-b" of a request, or null.
  function rangeOf(input, init) {
    var h = (init && init.headers) || (input && input.headers);
    if (!h) return null;
    var v = typeof h.get === 'function' ? h.get('Range') : (h.Range || h.range);
    var m = /^bytes=(\d+)-(\d*)$/.exec(String(v || '').trim());
    return m ? [Number(m[1]), m[2] ? Number(m[2]) : Infinity] : null;
  }

  // A byte range of a split file: only the pieces it covers, each with a Range
  // request of its own (a whole piece if the server ignores Range).
  function ranged(p, e, first, last) {
    var pieces = piecesOf(p, e);
    var total = 0;
    pieces.forEach(function (x) { total += x[2]; });
    last = Math.min(last, total - 1);
    if (first > last) {
      return Promise.resolve(new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } }));
    }
    var parts = [];
    var start = 0;
    pieces.forEach(function (x) {
      var end = start + x[2] - 1;
      if (end >= first && start <= last) {
        var a = Math.max(first, start) - start, b = Math.min(last, end) - start;
        var whole = a === 0 && b === x[2] - 1;
        parts.push((whole ? fetchPiece(cdnUrl(x[0], x[1]), 3)
          : nativeFetch(cdnUrl(x[0], x[1]), { credentials: 'omit', headers: { Range: 'bytes=' + a + '-' + b } }))
          .then(function (r) {
            if (r.status !== 206 && r.status !== 200) throw new Error('[jsd] ' + x[1] + ': HTTP ' + r.status);
            return r.arrayBuffer().then(function (buf) {
              return r.status === 206 ? new Uint8Array(buf) : new Uint8Array(buf, a, b - a + 1);
            });
          }));
      }
      start = end + 1;
    });
    return Promise.all(parts).then(function (chunks) {
      var out = new Uint8Array(last - first + 1);
      var at = 0;
      chunks.forEach(function (c) { out.set(c, at); at += c.length; });
      return new Response(out, { status: 206, headers: {
        'Content-Type': typeOf(p), 'Content-Length': String(out.length),
        'Content-Range': 'bytes ' + first + '-' + last + '/' + total } });
    });
  }

  /* ---- fetch ---- */
  window.fetch = function (input, init) {
    var isRequest = typeof Request !== 'undefined' && input instanceof Request;
    var url = isRequest ? input.url : String(input);
    var method = String((init && init.method) || (isRequest && input.method) || 'GET').toUpperCase();
    var p = method === 'GET' || method === 'HEAD' ? gamePath(url) : null;
    var e = lookup(p);
    if (e === undefined) return nativeFetch(input, init);
    var range = method === 'GET' && typeof e !== 'number' && !gunzip[p] ? rangeOf(input, init) : null;
    if (range) return ranged(p, e, range[0], range[1]);
    var direct = directUrl(p, e);
    if (direct) {
      var o = {};
      for (var k in init || {}) o[k] = init[k];
      if (isRequest) {
        if (!o.headers) o.headers = input.headers;
        if (!o.signal) o.signal = input.signal;
        if (!o.cache) o.cache = input.cache;
      }
      o.method = method;
      o.mode = 'cors';
      o.credentials = 'omit';
      return nativeFetch(direct, o);
    }
    return joined(p, e, method);
  };

  /* ---- XMLHttpRequest ---- */
  var XHR = XMLHttpRequest.prototype;
  var xOpen = XHR.open, xSend = XHR.send, xHeader = XHR.setRequestHeader;

  XHR.open = function (method, url) {
    var args = Array.prototype.slice.call(arguments);
    this.__jsd = null;
    var p = /^(GET|HEAD)$/i.test(method) ? gamePath(url) : null;
    var e = lookup(p);
    if (e !== undefined) {
      var direct = directUrl(p, e);
      if (direct) args[1] = direct;
      else this.__jsd = { p: p, e: e, args: args, headers: [] };
    }
    return xOpen.apply(this, args);
  };

  XHR.setRequestHeader = function (name, value) {
    if (this.__jsd) this.__jsd.headers.push([name, value]);
    return xHeader.apply(this, arguments);
  };

  XHR.send = function (body) {
    var job = this.__jsd;
    if (!job) return xSend.apply(this, arguments);
    this.__jsd = null;
    var xhr = this;
    var fire = function (type, loaded, total) {
      try {
        xhr.dispatchEvent(new ProgressEvent(type, { lengthComputable: total > 0, loaded: loaded || 0, total: total || 0 }));
      } catch (e) {}
    };
    fire('loadstart', 0, 0);
    blobUrl(job.p, job.e, function (loaded, total) { fire('progress', loaded, total); }).then(function (u) {
      var args = job.args.slice();
      args[1] = u;
      args[2] = true;
      xOpen.apply(xhr, args);
      job.headers.forEach(function (h) { try { xHeader.call(xhr, h[0], h[1]); } catch (e) {} });
      xSend.call(xhr, body);
    }, function (err) {
      console.error(err);
      fire('error', 0, 0);
      fire('loadend', 0, 0);
    });
  };

  /* ---- src properties set from script ---- */
  function mapUrl(value, apply) {
    var p = gamePath(value);
    var e = lookup(p);
    if (e === undefined) return apply(value);
    var direct = directUrl(p, e);
    if (direct) return apply(direct);
    blobUrl(p, e).then(apply, function (err) { console.error(err); apply(value); });
  }

  function hookSrc(proto) {
    var d = proto && Object.getOwnPropertyDescriptor(proto, 'src');
    if (!d || !d.set) return;
    Object.defineProperty(proto, 'src', {
      configurable: true,
      enumerable: d.enumerable,
      get: d.get,
      set: function (v) {
        var el = this;
        mapUrl(v, function (u) { d.set.call(el, u); });
      }
    });
  }

  [window.HTMLMediaElement, window.HTMLSourceElement, window.HTMLScriptElement, window.HTMLImageElement]
    .forEach(function (C) { if (C) hookSrc(C.prototype); });

  var setAttr = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    if (String(name).toLowerCase() === 'src' &&
        (this instanceof HTMLMediaElement || this instanceof HTMLSourceElement ||
         this instanceof HTMLScriptElement || this instanceof HTMLImageElement)) {
      this.src = value;
      return;
    }
    return setAttr.apply(this, arguments);
  };

  /* ---- workers: a worker script on another origin has to start from a blob ---- */
  if (window.Worker) {
    var NativeWorker = window.Worker;
    var Bridged = function (url, options) {
      var p = gamePath(url);
      if (p === null) return new NativeWorker(url, options);
      var e = lookup(p);
      var target = (e !== undefined && directUrl(p, e)) || absolute(url);
      var code = options && options.type === 'module'
        ? 'import ' + JSON.stringify(target) + ';'
        : 'importScripts(' + JSON.stringify(target) + ');';
      return new NativeWorker(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })), options);
    };
    Bridged.prototype = NativeWorker.prototype;
    window.Worker = Bridged;
  }

  /* ---- page navigation ---- */
  // The page itself lives on the host site, not on jsDelivr (which serves HTML
  // as plain text), so a link to another page of the game has to be loaded by
  // the bridge. The site provides __jsdOpen for that; on its own the bridge
  // rewrites the current document.
  var current = window.__jsdPage || absolute('index.html');

  function withBase(html, pageUrl) {
    var tag = '<base href="' + pageUrl.replace(/[^\/]*$/, '').replace(/"/g, '&quot;') + '">';
    return /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, function (m) { return m + tag; }) : tag + html;
  }

  // Any URL of a game page -> the same page on the home commit.
  function pageUrl(url) {
    var p = gamePath(url);
    var u = new URL(absolute(url));
    return PREFIX + HOME + '/' + encodePath(p) + u.search + u.hash;
  }

  function openPage(url) {
    url = pageUrl(url);
    var host = null;
    try { host = window.parent !== window && window.parent.__jsdOpen; } catch (e) {}
    if (typeof host === 'function') { host(window, url); return; }
    var u = new URL(url);
    var page = u.href.replace(/[?#].*$/, '');
    window.fetch(page).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    }).then(function (html) {
      try {
        history.replaceState(null, '', new URL(u.search + u.hash, location.href).href);
      } catch (e) {}
      window.__jsdPage = url;
      current = url;
      document.open();
      document.write(withBase(html, page));
      document.close();
    }).catch(function (err) { console.error('[jsd] could not open ' + url, err); });
  }

  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest && ev.target.closest('a[href]');
    if (!a || ev.defaultPrevented || ev.button !== 0 || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    if (a.target && a.target !== '_self') return;
    if (a.hasAttribute('download')) return;
    var raw = a.getAttribute('href');
    if (raw.charAt(0) === '#') {
      // With <base> pointing elsewhere, "#x" would leave the page.
      ev.preventDefault();
      location.hash = raw;
      return;
    }
    if (gamePath(a.href) === null) return;
    ev.preventDefault();
    openPage(a.href);
  }, true);

  if (window.navigation && window.navigation.addEventListener) {
    window.navigation.addEventListener('navigate', function (ev) {
      if (!ev.cancelable || ev.defaultPrevented || ev.hashChange || ev.downloadRequest) return;
      if (ev.navigationType === 'traverse') return;
      if (ev.destination && ev.destination.sameDocument) return;
      if (ev.navigationType === 'reload') {
        ev.preventDefault();
        openPage(current);
        return;
      }
      var url = ev.destination && ev.destination.url;
      if (!url || gamePath(url) === null) return;
      ev.preventDefault();
      openPage(url);
    });
  }

  window.__jsdBridge = {
    prefix: PREFIX,
    home: HOME,
    path: gamePath,
    url: function (u) {
      var p = gamePath(u), e = lookup(p);
      return e === undefined ? u : directUrl(p, e);
    },
    open: openPage
  };
})();
