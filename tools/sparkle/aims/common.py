# Shared wording for the "You will / Why" boxes (Porter, Dec 2026: "clearly state what they are doing before each task").
# Each unit file (aims/u10.py … aims/u17.py) builds {code: {task id: (you, why)}} and calls write(), which saves
# tools/sparkle/lessons/<code>/aims.json for build_lesson.py. "You will" continues the heading, so it starts lowercase;
# "Why:" starts with a capital (write() makes sure).
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))


def mental(strategy, why):
    return ('study the example, then ' + strategy + ' for each quick problem. Type each answer and press Check.', why)


def crew(topic):
    """Unit 10 (Pixel Quest): the Crew stand in the game, and their ways are printed here too."""
    return ('read how each Math Crew member solved ' + topic + ' (or walk to them in the game to hear it), pick the way you '
            'would use, and write why.',
            'seeing more than one way helps you pick one that is quick and sure for you, and lets you check an answer a '
            'second way.')


def ways(topic):
    """Units 11–17 (classical layer): the four Crew cards under the Think problem."""
    return ('read the four ways the Math Crew solved ' + topic + ', then write which way you would use and why.',
            'seeing more than one way helps you pick one that is quick and sure for you, and lets you check an answer a '
            'second way.')


def worked(next_job, done='solved'):
    return ('read the problem that is already ' + done + ' (nothing to type) and follow the way that makes more sense to you. You '
            'will use the same steps on ' + next_job + '.',
            'a problem solved step by step shows you what to do before you try one on your own.')


def write(A):
    for code, tasks in A.items():
        out = {}
        for tid, (you, why) in tasks.items():
            you, why = you.strip(), why.strip()
            out[tid] = {'you': you[0].lower() + you[1:] if not you[:2].isupper() else you, 'why': why[0].upper() + why[1:]}
        p = os.path.join(HERE, '..', 'lessons', code, 'aims.json')
        json.dump(out, open(p, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
        print('wrote', os.path.relpath(p, os.path.join(HERE, '..')), len(out), 'tasks')


def think(find, tools, why):
    """Units 11–17: the opening problem, tried before any teaching."""
    return ('make a guess, then find ' + find + ' any way you like (' + tools + '), and write what you notice and wonder.', why)


def guided(moves, why):
    """Units 11–17: Your Turn, the steps that open one at a time."""
    return (moves + ' Each step opens when you finish the one before it.', why)
