content = open('c:/Users/piyus/Downloads/newnitindaweb/src/components/SolarSystemFallback.tsx', 'rb').read()
content = content.replace(b'{/* Orbiting "planets" (logo placeholders)}}', b'{/* Orbiting "planets" (logo placeholders) */}')
open('c:/Users/piyus/Downloads/newnitindaweb/src/components/SolarSystemFallback.tsx', 'wb').write(content)
print('Fixed!')