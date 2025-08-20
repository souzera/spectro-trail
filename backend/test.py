from toolkit.processor import generate_analysis

def test_generate_analysis():
    result = generate_analysis("samples/spongebob-fail.mp3")
    assert result is not None
    assert "centroid" in result
    assert "spread" in result
    assert "time" in result

test_generate_analysis()