# VR Bridge Android

Application Android native destinée à organiser et lancer les applications installées, avec deux modes de commande :
- manette physique Bluetooth/USB (si le jeu la prend en charge) ;
- commandes tactiles superposées via le service d'accessibilité, à activer volontairement.

## Limites réelles
VR Bridge ne contient aucun jeu et ne crée aucun monde. Il lance les jeux originaux installés. Un titre doit déjà être compatible Android/VR. Une application tierce ne peut pas convertir universellement un jeu non-VR en jeu VR ni injecter librement des commandes dans tous les jeux. Le support de chaque jeu dépend de son moteur, de ses permissions, de ses entrées et du matériel.

Le service tactile est expérimental : il envoie des gestes Android et ne reproduit pas une vraie manette 6DoF. Les joysticks tactiles nécessitent une configuration propre à chaque jeu et les gestes ne conviennent pas à tous les jeux.

## Matériel cible
Samsung Galaxy A05s, Android 15, 4 Go RAM. L'application n'essaie pas de remplir toute la RAM : Android doit garder une marge pour éviter les arrêts forcés et préserver le jeu au premier plan.

## Compilation
Avec JDK 17 et Android SDK 35 :
`gradle assembleDebug`
